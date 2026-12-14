import { Link } from 'react-router-dom'

export default function PrivacyPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="section-kicker">LEGAL &amp; PRIVACY</div>
          <h1>Privacy Policy</h1>
          <p className="section-lead">Last updated: December 14, 2026</p>
        </div>
      </section>

      <article className="container article-body">
        <h2>1. Information We Collect</h2>
        <p>
          When you submit a consultation request on Sahil Maths, we collect the parent or
          guardian&apos;s name, email address, optional phone number, student&apos;s class, school
          board, and learning goals.
        </p>

        <h2>2. How We Use Your Information</h2>
        <p>
          Your information is used strictly to respond to your enquiry, schedule your free
          15-minute consultation, and plan personalized one-to-one mathematics lessons. We never
          sell or rent personal data to third parties.
        </p>

        <h2>3. Data Retention &amp; Contact</h2>
        <p>
          You may request deletion or updates to your contact details at any time by replying to
          your consultation email.
        </p>

        <div style={{ marginTop: 40 }}>
          <Link to="/" className="policy-link">
            ← Return to Sahil Maths home
          </Link>
        </div>
      </article>
    </main>
  )
}
