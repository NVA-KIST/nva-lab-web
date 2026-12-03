import { mockAlbumPhotos, mockBlogPosts, mockMembers, mockNews, mockProjects, mockPublications, mockSiteContent } from "./mock-data";
import { defaultFaq, parseFaq } from "./faq";
import { localizeNotionFile } from "./notion-files";
import type { AlbumPhoto, BlogPost, Member, MemberCategory, NewsItem, Project, Publication, RichTextSegment, SiteContent } from "./types";

type NotionRichText = {
  plain_text?: string;
  annotations?: {
    bold?: boolean;
    italic?: boolean;
  };
};

type NotionFile = {
  type?: "file" | "external";
  file?: { url?: string };
  external?: { url?: string };
};

type NotionProperty = {
  type?: string;
  title?: NotionRichText[];
  rich_text?: NotionRichText[];
  select?: { name?: string } | null;
  multi_select?: { name?: string }[];
  email?: string | null;
  url?: string | null;
  number?: number | null;
  date?: { start?: string } | null;
  files?: NotionFile[];
};

type NotionPage = {
  id: string;
  properties: Record<string, NotionProperty>;
};

type NotionListResponse = {
  results?: NotionPage[];
  has_more?: boolean;
  next_cursor?: string | null;
};

const token = process.env.NOTION_TOKEN;

function getDatabaseId(envKey: string) {
  const raw = process.env[envKey]?.trim();
  if (!raw) return undefined;

  const withoutEnvName = raw.includes("=") ? raw.split("=").pop() : raw;
  const withoutQuery = withoutEnvName?.split("?")[0] ?? "";
  const withoutTrailingSlash = withoutQuery.replace(/\/$/, "");
  const lastPathPart = withoutTrailingSlash.split("/").pop() ?? withoutTrailingSlash;
  const idMatch = lastPathPart.match(/[0-9a-fA-F]{32}/);

  return idMatch?.[0] ?? lastPathPart;
}

async function queryDatabase(databaseId: string): Promise<NotionPage[]> {
  if (!token) return [];

  const pages: NotionPage[] = [];
  let cursor: string | undefined;

  do {
    const response = await fetch(`https://api.notion.com/v1/databases/${databaseId}/query`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "Notion-Version": "2022-06-28"
      },
      body: JSON.stringify({
        page_size: 100,
        start_cursor: cursor
      })
    });

    if (!response.ok) {
      const body = await response.text();
      throw new Error(`Notion query failed for ${databaseId}: ${response.status} ${response.statusText}. ${body}`);
    }

    const data = (await response.json()) as NotionListResponse;
    pages.push(...(data.results ?? []));
    cursor = data.next_cursor ?? undefined;
  } while (cursor);

  return pages.reverse();
}

function text(prop?: NotionProperty) {
  return richTextPlain(prop);
}

function richTextItems(prop?: NotionProperty) {
  return prop?.rich_text ?? prop?.title ?? [];
}

function richTextPlain(prop?: NotionProperty) {
  return richTextItems(prop)
    .map((item) => item.plain_text ?? "")
    .join("")
    .trim();
}

function richTextSegments(prop?: NotionProperty): RichTextSegment[] {
  return richTextItems(prop)
    .map((item) => ({
      text: item.plain_text ?? "",
      bold: item.annotations?.bold,
      italic: item.annotations?.italic
    }))
    .filter((segment) => segment.text.length > 0);
}

function title(prop?: NotionProperty) {
  return (prop?.title ?? []).map((item) => item.plain_text ?? "").join("").trim();
}

function select(prop?: NotionProperty) {
  return prop?.select?.name?.trim();
}

function multiSelect(prop?: NotionProperty) {
  return (prop?.multi_select ?? []).map((item) => item.name).filter(Boolean) as string[];
}

function fileUrl(prop?: NotionProperty) {
  const first = prop?.files?.[0];
  if (!first) return undefined;
  return first.type === "external" ? first.external?.url : first.file?.url;
}

function number(prop?: NotionProperty) {
  return prop?.number ?? undefined;
}

function date(prop?: NotionProperty) {
  return prop?.date?.start;
}

function url(prop?: NotionProperty) {
  return prop?.url ?? undefined;
}

function email(prop?: NotionProperty) {
  return prop?.email ?? undefined;
}

function textOrEmail(prop?: NotionProperty) {
  return email(prop) || text(prop) || title(prop);
}

function normalizeCategory(value?: string): MemberCategory {
  if (value === "MS-PhD" || value === "MS" || value === "Undergraduate" || value === "Alumni") return value;
  return value === "Director" ? "Director" : "MS";
}

function parseBioSections(raw: string) {
  if (!raw) return undefined;

  const sections = raw
    .split(/\n(?=##\s+)/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const lines = chunk.split("\n").map((line) => line.trim()).filter(Boolean);
      const heading = lines[0]?.replace(/^##\s*/, "") || "Bio";
      const items = lines.slice(1).map((line) => {
        const cleaned = line.replace(/^[-*]\s*/, "");
        const match = cleaned.match(/^([^:]+):\s*(.+)$/);
        if (!match) return { text: cleaned };
        return { period: match[1], text: match[2] };
      });
      return { title: heading, items: items.length ? items : [{ text: "" }] };
    });

  return sections.length ? sections : undefined;
}

function pageToMember(page: NotionPage): Member {
  const p = page.properties;
  return {
    id: page.id,
    name: title(p.Name) || "Unnamed",
    koreanName: text(p["Name (Korean)"]),
    category: normalizeCategory(select(p.Category)),
    degree: text(p["Degree/School"]),
    email: email(p.Email),
    interests: multiSelect(p.Interests),
    photoUrl: fileUrl(p.Photo),
    role: normalizeCategory(select(p.Category)) === "Director" ? "Lab Director" : undefined,
    location: normalizeCategory(select(p.Category)) === "Director" ? "KIST L8 Building, Seoul, Republic of Korea" : undefined,
    bioSections: parseBioSections(text(p.Bio))
  };
}

function pageToPublication(page: NotionPage): Publication {
  const p = page.properties;
  const authorsRich = richTextSegments(p.Authors);

  return {
    id: page.id,
    title: title(p.Title) || "Untitled publication",
    authors: richTextPlain(p.Authors),
    authorsRich: authorsRich.length ? authorsRich : undefined,
    venue: text(p.Venue),
    year: number(p.Year) ?? new Date().getFullYear(),
    type: (select(p.Type) as Publication["type"]) ?? "Conference",
    scope: (select(p.Scope) as Publication["scope"]) ?? "Domestic",
    status: select(p.Status),
    index: text(p.Index) || select(p.Index) || undefined,
    figureUrl: fileUrl(p.Figure)
  };
}

function pageToProject(page: NotionPage): Project {
  const p = page.properties;
  return {
    id: page.id,
    title: title(p.Title) || "Untitled project",
    venue: text(p["Venue/Award"]),
    year: number(p.Year) ?? new Date().getFullYear(),
    keywords: multiSelect(p.Keywords),
    description: text(p.Description)
      .split("\n")
      .map((line) => line.replace(/^[-*]\s*/, "").trim())
      .filter(Boolean),
    githubUrl: url(p["GitHub URL"]),
    photoUrl: fileUrl(p.Photo)
  };
}

function pageToNews(page: NotionPage): NewsItem {
  const p = page.properties;
  return {
    id: page.id,
    date: date(p.Date) ?? new Date().toISOString(),
    headline: title(p.Headline) || "Untitled news",
    link: url(p.Link)
  };
}

function pageToAlbumPhoto(page: NotionPage): AlbumPhoto | null {
  const p = page.properties;
  const photoUrl = fileUrl(p.Photo);
  if (!photoUrl) return null;

  return {
    id: page.id,
    photoUrl,
    date: date(p.Date) ?? new Date().toISOString(),
    caption: text(p.Caption) || title(p.Caption) || ""
  };
}

function pageToBlogPost(page: NotionPage): BlogPost {
  const p = page.properties;
  return {
    id: page.id,
    title: title(p.Title) || "Untitled post",
    date: date(p.Date) ?? new Date().toISOString(),
    body: text(p.Body),
    link: url(p.Link)
  };
}

function sortByDateDesc<T extends { date: string }>(items: T[]) {
  return [...items].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

function pageKey(page: NotionPage) {
  const p = page.properties;
  return (title(p.Key) || text(p.Key)).trim().toLowerCase();
}

function normalizeTone(value?: string): SiteContent["researchAreas"][number]["tone"] {
  if (value === "red" || value === "gold") return value;
  return "blue";
}

function parseResearchAreas(body: string): SiteContent["researchAreas"] {
  const tones: SiteContent["researchAreas"][number]["tone"][] = ["blue", "red", "gold"];

  return body
    .split("\n")
    .map((line) => line.replace(/^[-*]\s*/, "").trim())
    .filter(Boolean)
    .map((line, index) => {
      const parts = line.split(":").map((part) => part.trim());
      const title = parts[0];
      const description = parts.slice(1).join(":");

      return {
        id: `research-area-${index + 1}`,
        title,
        body: description,
        tone: tones[index % tones.length],
        order: index + 1
      };
    });
}

function pageToSiteContent(pages: NotionPage[]): SiteContent {
  const byKey = new Map(pages.map((page) => [pageKey(page), page.properties]));
  const about = byKey.get("about");
  const contact = byKey.get("contact");
  const faqFromNotion = parseFaq(text(byKey.get("faq")?.Body));
  const researchAreaBody = text(byKey.get("research-area")?.Body);
  const researchAreasFromBody = parseResearchAreas(researchAreaBody);
  const researchAreasFromRows = pages
    .map((page) => ({ key: pageKey(page), properties: page.properties, id: page.id }))
    .filter((page) => page.key.startsWith("research-") && page.key !== "research-area")
    .map((page, index) => ({
      id: page.key || page.id,
      title: text(page.properties.Heading) || title(page.properties.Heading) || page.key.replace(/^research-/, ""),
      body: text(page.properties.Body),
      tone: normalizeTone(select(page.properties.Tone) || text(page.properties.Tone)),
      order: number(page.properties.Order) ?? index + 1
    }))
    .filter((area) => area.title && area.body);

  return {
    about: {
      body: text(about?.Body) || mockSiteContent.about.body
    },
    researchAreas: researchAreasFromBody.length
      ? researchAreasFromBody
      : researchAreasFromRows.length
        ? researchAreasFromRows
        : mockSiteContent.researchAreas,
    contact: {
      address: text(contact?.Address) || mockSiteContent.contact.address,
      directorName: text(contact?.["Director Name"]) || mockSiteContent.contact.directorName,
      directorRole: text(contact?.["Director Role"]) || mockSiteContent.contact.directorRole,
      directorEmail: textOrEmail(contact?.["Director Email"]) || mockSiteContent.contact.directorEmail
    },
    faq: faqFromNotion.length ? faqFromNotion : defaultFaq
  };
}

export async function getMembers(): Promise<Member[]> {
  const id = getDatabaseId("NOTION_MEMBERS_DATABASE_ID");
  if (!id || !token) return mockMembers;

  const pages = await queryDatabase(id);
  return Promise.all(
    pages.map(pageToMember).map(async (member) => ({ ...member, photoUrl: await localizeNotionFile(member.photoUrl, `${member.id}-photo`) }))
  );
}

export async function getPublications(): Promise<Publication[]> {
  const id = getDatabaseId("NOTION_PUBLICATIONS_DATABASE_ID");
  if (!id || !token) return mockPublications;

  const pages = await queryDatabase(id);
  return Promise.all(
    pages
      .map(pageToPublication)
      .map(async (publication) => ({ ...publication, figureUrl: await localizeNotionFile(publication.figureUrl, `${publication.id}-figure`) }))
  );
}

export async function getProjects(): Promise<Project[]> {
  const id = getDatabaseId("NOTION_PROJECTS_DATABASE_ID");
  if (!id || !token) return mockProjects;

  const pages = await queryDatabase(id);
  return Promise.all(
    pages.map(pageToProject).map(async (project) => ({ ...project, photoUrl: await localizeNotionFile(project.photoUrl, `${project.id}-photo`) }))
  );
}

export async function getNews(): Promise<NewsItem[]> {
  const id = getDatabaseId("NOTION_NEWS_DATABASE_ID");
  if (!id || !token) return mockNews;

  const pages = await queryDatabase(id);
  return sortByDateDesc(pages.map(pageToNews));
}

export async function getAlbumPhotos(): Promise<AlbumPhoto[]> {
  const id = getDatabaseId("NOTION_ALBUM_DATABASE_ID");
  if (!id || !token) return mockAlbumPhotos;

  const pages = await queryDatabase(id);
  const photos = pages.map(pageToAlbumPhoto).filter((photo): photo is AlbumPhoto => photo !== null);
  const localized = await Promise.all(
    photos.map(async (photo) => ({ ...photo, photoUrl: (await localizeNotionFile(photo.photoUrl, `${photo.id}-photo`)) ?? photo.photoUrl }))
  );
  return sortByDateDesc(localized);
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const id = getDatabaseId("NOTION_BLOGS_DATABASE_ID");
  if (!id || !token) return mockBlogPosts;

  const pages = await queryDatabase(id);
  return sortByDateDesc(pages.map(pageToBlogPost));
}

export async function getSiteContent(): Promise<SiteContent> {
  const id = getDatabaseId("NOTION_SITE_CONTENT_DATABASE_ID");
  if (!id || !token) return mockSiteContent;

  const pages = await queryDatabase(id);
  return pageToSiteContent(pages);
}
