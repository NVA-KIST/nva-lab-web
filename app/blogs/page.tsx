import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { getBlogPosts } from "@/lib/notion";

export const revalidate = 300;

function formatBlogDate(date: string) {
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) return date;
  return `${value.getFullYear()}.${String(value.getMonth() + 1).padStart(2, "0")}.${String(value.getDate()).padStart(2, "0")}`;
}

export default async function BlogsPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <PageHeader active="blogs" title="Blogs" />
      <main className="blogs-page">
        {posts.length ? (
          <div className="blog-list">
            {posts.map((post) => (
              <article className="blog-item" key={post.id}>
                <div className="blog-date">{formatBlogDate(post.date)}</div>
                <div>
                  <h2 className="blog-title">
                    {post.link ? (
                      <a href={post.link} target="_blank" rel="noreferrer">
                        {post.title}
                      </a>
                    ) : (
                      post.title
                    )}
                  </h2>
                  {post.body ? <p className="blog-body">{post.body}</p> : null}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">No blog posts yet.</div>
        )}
      </main>
      <Footer />
    </>
  );
}
