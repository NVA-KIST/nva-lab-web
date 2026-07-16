export type MemberCategory = "Director" | "MS-PhD" | "MS" | "Undergraduate" | "Alumni";

export type BioSection = {
  title: string;
  items: {
    period?: string;
    text: string;
    detail?: string;
  }[];
};

export type Member = {
  id: string;
  name: string;
  koreanName?: string;
  category: MemberCategory;
  degree?: string;
  email?: string;
  interests: string[];
  photoUrl?: string;
  role?: string;
  location?: string;
  bioSections?: BioSection[];
};

export type Publication = {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: "Journal" | "Conference" | "Patent";
  scope: "International" | "Domestic";
  status?: string;
  figureUrl?: string;
};

export type Project = {
  id: string;
  title: string;
  venue: string;
  year: number;
  keywords: string[];
  description: string[];
  githubUrl?: string;
  photoUrl?: string;
};

export type NewsItem = {
  id: string;
  date: string;
  headline: string;
  link?: string;
};

export type SiteContent = {
  about: {
    body: string;
  };
  researchAreas: {
    id: string;
    title: string;
    body: string;
    tone: "blue" | "red" | "gold";
    order: number;
  }[];
  contact: {
    address: string;
    directorName: string;
    directorRole: string;
    directorEmail: string;
  };
};
