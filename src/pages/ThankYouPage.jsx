import { Link, useLocation } from 'react-router-dom'

export default function ThankYouPage() {
  const { state } = useLocation()
  const parentName = state?.parentName

  return (
    <main className="thank-you-page">
      <div className="container">
        <div className="thank-you-card">
          <div className="section-kicker">CONSULTATION REQUEST RECEIVED</div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: '0 0 16px' }}>
            Thank you{parentName ? `, ${parentName}` : ''}!
          </h1>
          <p className="section-lead" style={{ marginBottom: 28 }}>
            Your free 15-minute consultation request has been received by Sahil Maths. We will
            reply to your email shortly to confirm a convenient time.
          </p>
          <Link to="/" className="primary-button" style={{ marginTop: 0 }}>
            Return to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
