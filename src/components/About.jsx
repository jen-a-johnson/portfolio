import Reveal from './Reveal'

const skills = [
  'Escalation Management',
  'Customer Insights',
  'Adoption & Enablement',
  'Stakeholder Reporting',
  'Cross-functional Coordination',
  'Workflow Automation',
  'AI / LLM Integration',
  'HubSpot · Linear · Pendo',
]

export default function About() {
  return (
    <section id="about">
      <div className="section-container">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="section-title">Close to the customer.</h2>
        </Reveal>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '64px',
          alignItems: 'start',
        }}>
          <Reveal>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '1.05rem', lineHeight: 1.8 }}>
              I&apos;m a Product Manager in B2B SaaS, and most of my work starts with customers: escalations,
              feedback, usage data, and the conversations behind them. I get support, sales, and engineering
              working from the same picture, then fix the process so problems get solved, not just closed.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.8 }}>
              I also lead enablement. I learn new tools quickly, then teach people with and without a technical
              background to use them in their daily work. I follow through, and I care about results you can measure.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <blockquote style={{
              borderLeft: '2px solid var(--text)',
              paddingLeft: '20px',
              marginBottom: '40px',
              fontSize: '1.2rem',
              fontWeight: 500,
              lineHeight: 1.5,
              letterSpacing: '-0.015em',
            }}>
              &ldquo;Curious enough to explore, technical enough to ship.&rdquo;
            </blockquote>

            <p className="eyebrow" style={{ marginBottom: '14px' }}>Focus areas</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {skills.map(skill => (
                <span key={skill} style={{
                  border: '1px solid var(--border)',
                  color: 'var(--text-muted)',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  fontSize: '0.85rem',
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
