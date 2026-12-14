import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const INITIAL_FORM = {
  parentName: '',
  email: '',
  phone: '',
  studentClass: '',
  board: '',
  supportNeeded: '',
  preferredTimes: '',
  goals: '',
  rateAck: false,
  privacyAck: false,
}

export default function ConsultationForm() {
  const [form, setForm] = useState(INITIAL_FORM)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/thank-you', { state: { parentName: form.parentName } })
  }

  return (
    <form id="consultation-form" className="consultation-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <div className="section-kicker">FREE 15-MINUTE CONSULTATION</div>
        <h3>Tell me how I can help.</h3>
        <p>Required fields are marked with an asterisk.</p>
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="parentName">
            Parent or guardian&apos;s name <span className="req">*</span>
          </label>
          <input
            id="parentName"
            name="parentName"
            type="text"
            required
            value={form.parentName}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label htmlFor="email">
            Email address <span className="req">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label htmlFor="phone">Phone number (optional)</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="e.g. +91 98765 43210"
            value={form.phone}
            onChange={handleChange}
          />
          <span className="field-helper">Include your country code so I can call you back.</span>
        </div>

        <div className="form-field">
          <label htmlFor="studentClass">
            Student&apos;s class <span className="req">*</span>
          </label>
          <select
            id="studentClass"
            name="studentClass"
            required
            value={form.studentClass}
            onChange={handleChange}
          >
            <option value="">Select class</option>
            <option value="Class 6">Class 6</option>
            <option value="Class 7">Class 7</option>
            <option value="Class 8">Class 8</option>
            <option value="Class 9">Class 9</option>
            <option value="Class 10">Class 10</option>
            <option value="Class 11">Class 11</option>
            <option value="Class 12">Class 12</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="board">
            School board or curriculum <span className="req">*</span>
          </label>
          <select id="board" name="board" required value={form.board} onChange={handleChange}>
            <option value="">Select board</option>
            <option value="CBSE">CBSE</option>
            <option value="ICSE / ISC">ICSE / ISC</option>
            <option value="State Board">State Board</option>
            <option value="IB">IB</option>
            <option value="Cambridge / IGCSE">Cambridge / IGCSE</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="supportNeeded">
            Support needed <span className="req">*</span>
          </label>
          <select
            id="supportNeeded"
            name="supportNeeded"
            required
            value={form.supportNeeded}
            onChange={handleChange}
          >
            <option value="">Select support type</option>
            <option value="Ongoing tuition">Ongoing tuition</option>
            <option value="Concept clarification">Concept clarification</option>
            <option value="Homework or assignments">Homework or assignments</option>
            <option value="Exam preparation">Exam preparation</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-field full">
          <label htmlFor="preferredTimes">Preferred days or times</label>
          <input
            id="preferredTimes"
            name="preferredTimes"
            type="text"
            placeholder="For example: weekday evenings"
            value={form.preferredTimes}
            onChange={handleChange}
          />
        </div>

        <div className="form-field full">
          <label htmlFor="goals">
            Topics or learning goals <span className="req">*</span>
          </label>
          <textarea
            id="goals"
            name="goals"
            rows={4}
            required
            placeholder="Briefly describe the topics, current difficulties or upcoming exam."
            value={form.goals}
            onChange={handleChange}
          />
        </div>

        <label className="qualification-field">
          <input
            type="checkbox"
            name="rateAck"
            required
            checked={form.rateAck}
            onChange={handleChange}
          />
          <span>
            I understand that lessons are live, one-to-one Zoom sessions. I understand that the
            promotional rate is ₹249 per 30-minute session and that the regular rate will become
            ₹399 per 30-minute session after the promotional period. <span className="req">*</span>
          </span>
        </label>

        <label className="consent-field">
          <input
            type="checkbox"
            name="privacyAck"
            required
            checked={form.privacyAck}
            onChange={handleChange}
          />
          <span>
            I have read the <Link to="/privacy">Privacy Policy</Link> and agree that Sahil Maths
            may use this information to respond to my enquiry and arrange tutoring.{' '}
            <span className="req">*</span>
          </span>
        </label>

        <div className="form-actions">
          <button type="submit" className="mango-button">
            Send Consultation Request
          </button>
        </div>

        <p className="form-footnote">
          Please do not include passwords, financial information or other sensitive personal
          information.
        </p>
      </div>
    </form>
  )
}
