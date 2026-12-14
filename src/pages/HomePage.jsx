import { Link } from 'react-router-dom'
import ConsultationForm from '../components/ConsultationForm'
import {
  CalendarIcon,
  GraduationIcon,
  StarIcon,
  TagIcon,
  VideoIcon,
} from '../components/Icons'
import MathScene from '../components/MathScene'
import {
  FAQ_ITEMS,
  OUTCOME_CARDS,
  PROCESS_STEPS,
  SUBJECT_TOPICS,
  TRUST_ITEMS,
} from '../data/siteData'

function renderTrustIcon(icon) {
  if (icon === 'graduation') return <GraduationIcon />
  if (icon === 'star') return <StarIcon />
  return <VideoIcon />
}

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section id="home" className="hero">
        <div className="container-wide hero-grid">
          <div className="hero-copy">
            <figure className="tutor-photo mobile-hero-photo">
              <div className="tutor-photo-frame" aria-label="Sahil portrait">
                <svg viewBox="0 0 240 240" width="210" height="210" aria-hidden="true">
                  <circle cx="120" cy="88" r="46" fill="#ffffff" fillOpacity="0.92" />
                  <path
                    d="M42 222 C42 170 76 146 120 146 C164 146 198 170 198 222"
                    fill="#ffffff"
                    fillOpacity="0.92"
                  />
                  <text
                    x="120"
                    y="100"
                    textAnchor="middle"
                    fill="#4927cd"
                    fontFamily="Geist, Arial, sans-serif"
                    fontWeight="900"
                    fontSize="36"
                  >
                    SM
                  </text>
                </svg>
              </div>
              <figcaption className="tutor-photo-caption">
                <strong>Sahil</strong>
                <span>Sahil Maths · Classes 6–12</span>
              </figcaption>
            </figure>

            <div className="eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              <span>FOCUSED ATTENTION. STRONGER MATH.</span>
            </div>

            <h1>
              One-to-one online math tutoring for <strong>Classes 6–12</strong>
            </h1>

            <p className="hero-lede">
              Personalized support. Clear concepts. Better problem solving.
            </p>

            <a href="#consultation-form" className="mobile-hero-cta">
              <CalendarIcon size={18} />
              <span>Book Your Free Consultation</span>
            </a>

            <div className="rate-card">
              <div className="rate-card-icon">
                <TagIcon size={28} />
              </div>
              <div className="rate-card-body">
                <div>
                  <div className="rate-card-title">Promotional rate</div>
                  <div className="rate-card-sub">per 30-minute Zoom session</div>
                </div>
                <div className="rate-card-price">₹249</div>
              </div>
            </div>

            <div className="trust-row">
              {TRUST_ITEMS.map((item) => (
                <div key={item.id} className="trust-card">
                  <div className={`trust-icon ${item.color}`}>{renderTrustIcon(item.icon)}</div>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <MathScene />
        </div>
      </section>

      {/* Meet Your Tutor */}
      <section id="about" className="section about-section">
        <div className="container">
          <div className="tutor-profile">
            <figure className="tutor-photo">
              <div className="tutor-photo-frame" aria-label="Tutor portrait placeholder">
                <svg viewBox="0 0 240 240" width="210" height="210" aria-hidden="true">
                  <circle cx="120" cy="88" r="46" fill="#ffffff" fillOpacity="0.92" />
                  <path
                    d="M42 222 C42 170 76 146 120 146 C164 146 198 170 198 222"
                    fill="#ffffff"
                    fillOpacity="0.92"
                  />
                  <text
                    x="120"
                    y="100"
                    textAnchor="middle"
                    fill="#4927cd"
                    fontFamily="Geist, Arial, sans-serif"
                    fontWeight="900"
                    fontSize="36"
                  >
                    SM
                  </text>
                </svg>
              </div>
              <figcaption className="tutor-photo-caption">
                <strong>Sahil</strong>
                <span>Sahil Maths · Classes 6–12</span>
              </figcaption>
            </figure>

            <div className="tutor-bio">
              <div className="section-kicker">MEET YOUR TUTOR</div>
              <h2>A patient, experienced guide.</h2>
              <p>
                Sahil is a dedicated mathematics educator helping students build strong foundations
                and lasting confidence in math. With a clear, structured teaching style, he makes
                challenging topics approachable for every learner.
              </p>
              <p>
                He provides personalized, one-to-one online mathematics tutoring for students in
                Classes 6–12. His patient, step-by-step approach helps students understand
                fundamental concepts, develop stronger problem-solving skills and become more
                confident in mathematics. Each Zoom session is adapted to the student&apos;s
                current level, schoolwork and individual learning goals.
              </p>
            </div>
          </div>

          <div className="outcome-grid">
            {OUTCOME_CARDS.map((card) => (
              <div key={card.num} className={`outcome-card ${card.variant}`}>
                <span className="outcome-num" aria-hidden="true">
                  {card.num}
                </span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="process" className="section process-section">
        <div className="container">
          <div className="process-header">
            <div className="section-kicker">HOW IT WORKS</div>
            <h2>Simple, focused and built around the student.</h2>
            <p className="section-lead">
              From the first conversation to every Zoom lesson, the process stays personal and
              straightforward.
            </p>
          </div>

          <div className="process-steps">
            {PROCESS_STEPS.map((item, idx) => (
              <div key={item.step} style={{ display: 'contents' }}>
                <div className="step-card">
                  <div className={`step-badge ${item.color}`}>{item.step}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                {idx < PROCESS_STEPS.length - 1 && <div className="step-line" aria-hidden="true" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section id="subjects" className="section subjects-section">
        <div className="container subjects-grid">
          <div className="subjects-intro">
            <div className="section-kicker">CLASSES 6–12</div>
            <h2>Support from foundations through senior-school mathematics.</h2>
            <p className="section-lead">
              Sessions can focus on a difficult chapter, regular school support, homework guidance,
              revision or exam preparation.
            </p>
            <a href="#consultation-form" className="primary-button">
              <span>Discuss Your Learning Goals</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="topic-grid">
            {SUBJECT_TOPICS.map((topic) => (
              <div key={topic.title} className="topic-card">
                <div className={`topic-symbol ${topic.color}`} aria-hidden="true">
                  {topic.symbol}
                </div>
                <div>
                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Offer */}
      <section id="pricing" className="section pricing-section">
        <div className="container pricing-grid">
          <div className="pricing-copy">
            <div className="section-kicker">PROMOTIONAL OFFER</div>
            <h2>Start with focused, affordable one-to-one support.</h2>
            <p className="section-lead">
              Short sessions keep students engaged and make it easy to schedule regular mathematics
              practice alongside school.
            </p>
          </div>

          <div className="price-panel">
            <div className="price-panel-label">Promotional rate</div>
            <div className="price-panel-amount">₹249</div>
            <div className="price-panel-unit">per 30-minute Zoom session</div>

            <ul className="price-features">
              <li>
                <span className="price-check" aria-hidden="true">
                  ✓
                </span>
                <span>One-to-one live instruction</span>
              </li>
              <li>
                <span className="price-check" aria-hidden="true">
                  ✓
                </span>
                <span>Personalized topic support</span>
              </li>
              <li>
                <span className="price-check" aria-hidden="true">
                  ✓
                </span>
                <span>Classes 6 through 12</span>
              </li>
              <li>
                <span className="price-check" aria-hidden="true">
                  ✓
                </span>
                <span>Free 15-minute consultation</span>
              </li>
            </ul>

            <a href="#consultation-form" className="mango-button">
              Book a Free Consultation
            </a>

            <p className="price-fine-print">
              Promotional rate: ₹249 per 30-minute session. Regular rate will become ₹399 after the
              promotional period.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section faq-section">
        <div className="container faq-grid">
          <div className="faq-intro">
            <div className="section-kicker">FREQUENTLY ASKED QUESTIONS</div>
            <h2>Everything you need to know before the first lesson.</h2>
            <p className="section-lead">
              Have a different question? It can be covered during the free consultation.
            </p>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>
                  <span>{item.q}</span>
                  <span className="faq-toggle" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section id="consultation" className="contact-section">
        <div className="contact-orbit one" aria-hidden="true" />
        <div className="contact-orbit two" aria-hidden="true" />

        <div className="container contact-grid">
          <div className="contact-copy">
            <div className="section-kicker">TAKE THE FIRST STEP</div>
            <h2>Let&apos;s make mathematics clearer and more manageable.</h2>
            <p className="section-lead">
              Request a free 15-minute consultation. Share the student&apos;s class, the topics
              where support is needed and a convenient time to talk.
            </p>
            <div className="contact-note">
              <strong>What happens next?</strong>
              <p>
                Your request will be sent directly to Sahil at Sahil Maths. You will receive a reply
                at the email address you provide.
              </p>
            </div>
          </div>

          <ConsultationForm />
        </div>
      </section>

      {/* Policies */}
      <section id="policies" className="section policies-section">
        <div className="container">
          <div className="policies-header">
            <div className="section-kicker">POLICIES AND DISCLOSURES</div>
            <h2>Clear expectations for every session.</h2>
          </div>

          <div className="policy-grid">
            <div className="policy-card">
              <h3>Privacy policy</h3>
              <p>
                Contact details submitted through the consultation form are used solely to respond
                to enquiries, schedule consultations and coordinate mathematics tutoring sessions. We
                never sell or share your personal details with third-party marketers.
              </p>
              <Link to="/privacy" className="policy-link">
                Read the complete Privacy Policy
              </Link>
            </div>

            <div className="policy-card">
              <h3>Cancellation and rescheduling</h3>
              <ul>
                <li>
                  Sessions cancelled or rescheduled at least 6 hours in advance are free of charge.
                </li>
                <li>
                  Requests made less than 6 hours before a session may be rescheduled once, subject
                  to availability.
                </li>
                <li>
                  Missed sessions without prior notice are non-refundable, and late arrivals do not
                  extend the scheduled end time.
                </li>
                <li>
                  If the tutor cancels a session, a full refund or replacement session is provided.
                </li>
                <li>
                  Sudden illness or technical emergencies are considered individually with care.
                </li>
              </ul>
            </div>
          </div>

          <p className="platform-disclaimer">
            Sahil Maths is an independent online mathematics tutoring service for Classes 6–12 and
            is not affiliated with or endorsed by any school board or examination authority.
          </p>
        </div>
      </section>
    </main>
  )
}
