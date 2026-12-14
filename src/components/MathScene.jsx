export default function MathScene() {
  return (
    <div className="math-scene" aria-label="Colorful mathematics illustration">
      <div className="scene-glow" />
      <div className="dot-field top-left" />
      <div className="dot-field bottom-right" />

      <span className="giant-num six" aria-hidden="true">
        6
      </span>
      <span className="giant-num two" aria-hidden="true">
        2
      </span>

      <div className="graph-card">
        <svg viewBox="0 0 220 210" width="100%" height="100%" aria-hidden="true">
          <defs>
            <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#f0ebf9" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="220" height="210" fill="url(#grid)" />
          {/* Axes */}
          <line x1="16" y1="142" x2="206" y2="142" stroke="#0d1739" strokeWidth="1.6" />
          <line x1="112" y1="16" x2="112" y2="196" stroke="#0d1739" strokeWidth="1.6" />
          <polygon points="206,142 199,138 199,146" fill="#0d1739" />
          <polygon points="112,16 108,23 116,23" fill="#0d1739" />
          <text
            x="96"
            y="24"
            fill="#0d1739"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontSize="14"
          >
            y
          </text>
          <text
            x="198"
            y="158"
            fill="#0d1739"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontSize="14"
          >
            x
          </text>
          {/* Parabola */}
          <path
            d="M 52 146 Q 112 204 172 146"
            fill="none"
            stroke="#6543e8"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Linear line */}
          <line
            x1="34"
            y1="202"
            x2="178"
            y2="92"
            stroke="#24b3eb"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <span className="floating-equation pythagoras">
        a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup>
      </span>

      <div className="formula-card formula-purple">
        y = ax<sup>2</sup> + bx + c
      </div>

      <div className="formula-card formula-white">
        <span>
          <em>x</em> =
        </span>
        <span className="fraction">
          <span className="fraction-top">
            −b ± √(b<sup>2</sup> − 4ac)
          </span>
          <span className="fraction-bottom">2a</span>
        </span>
      </div>

      <span className="floating-equation slope">
        m = (y<sub>2</sub> − y<sub>1</sub>) / (x<sub>2</sub> − x<sub>1</sub>)
      </span>

      <div className="triangle-card">
        <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
          <polygon
            points="22,92 98,92 98,26"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <polyline points="84,92 84,78 98,78" fill="none" stroke="#ffffff" strokeWidth="2.2" />
          <text x="56" y="109" fill="#ffffff" fontFamily="Georgia, serif" fontStyle="italic" fontSize="15">
            a
          </text>
          <text x="104" y="64" fill="#ffffff" fontFamily="Georgia, serif" fontStyle="italic" fontSize="15">
            c
          </text>
          <text x="48" y="54" fill="#ffffff" fontFamily="Georgia, serif" fontStyle="italic" fontSize="15">
            b
          </text>
        </svg>
      </div>
    </div>
  )
}
