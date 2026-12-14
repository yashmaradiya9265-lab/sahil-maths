import { Link, useParams } from 'react-router-dom'
import { BLOG_POSTS } from '../data/siteData'

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = BLOG_POSTS.find((item) => item.slug === slug)

  if (!post) {
    return (
      <main className="container article-body">
        <h1>Article not found</h1>
        <p>The math article you requested could not be found.</p>
        <Link to="/blog" className="policy-link">
          ← Back to Math Blog
        </Link>
      </main>
    )
  }

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="blog-tag">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="section-lead" style={{ maxWidth: 680 }}>
            {post.summary}
          </p>
        </div>
      </section>

      <article className="container article-body">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}

        <div style={{ marginTop: 48, paddingTop: 28, borderTop: '1px solid var(--line)' }}>
          <Link to="/blog" className="policy-link" style={{ marginTop: 0 }}>
            ← Back to all articles
          </Link>
        </div>
      </article>
    </main>
  )
}
