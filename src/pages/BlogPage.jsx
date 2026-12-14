import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BLOG_POSTS } from '../data/siteData'

export default function BlogPage() {
  const [query, setQuery] = useState('')

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return BLOG_POSTS
    return BLOG_POSTS.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="section-kicker">SAHIL MATHS BLOG</div>
          <h1>Math Blog</h1>
          <p className="section-lead" style={{ maxWidth: 640 }}>
            Clear, step-by-step explanations of core topics from Classes 6–12 mathematics.
          </p>

          <div className="blog-search-wrap">
            <label htmlFor="blog-search" className="blog-search-label">
              Search articles
            </label>
            <input
              id="blog-search"
              type="search"
              className="blog-search-input"
              placeholder="Try algebra or dot product"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="container">
        {filteredPosts.length === 0 ? (
          <div style={{ padding: '64px 0', textAlign: 'center', color: 'var(--muted)' }}>
            No articles matched &ldquo;{query}&rdquo;. Try searching for algebra, calculus, or
            vectors.
          </div>
        ) : (
          <div className="blog-grid">
            {filteredPosts.map((post) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="blog-card">
                <div>
                  <span className="blog-tag">{post.category}</span>
                  <h2>{post.title}</h2>
                  <p>{post.summary}</p>
                </div>
                <span className="blog-read-more">Read article →</span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
