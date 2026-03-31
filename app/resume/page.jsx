'use client'

export default function ResumePage() {
  return (
    <>
      <style jsx global>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #fff; }
        @media print {
          body { margin: 0; padding: 0; }
          .no-print { display: none !important; }
          .resume { padding: 0 !important; box-shadow: none !important; }
        }
        @page { margin: 0.4in 0.5in; size: letter; }
      `}</style>

      {/* Print bar */}
      <div className="no-print" style={{
        background: '#0B0B0C', padding: '1rem', textAlign: 'center',
        borderBottom: '1px solid #1F2937', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem'
      }}>
        <button onClick={() => window.print()} style={{
          background: '#FF3B30', color: '#fff', border: 'none', padding: '0.6rem 2rem',
          fontSize: '0.85rem', fontFamily: "'Inter', sans-serif", fontWeight: 600,
          cursor: 'pointer', letterSpacing: '0.04em'
        }}>
          ↓ Save as PDF
        </button>
        <a href="/" style={{
          color: '#9CA3AF', fontSize: '0.85rem', fontFamily: "'Inter', sans-serif",
          textDecoration: 'none'
        }}>
          ← Back to Portfolio
        </a>
      </div>

      <div className="resume" style={{
        maxWidth: '780px', margin: '2rem auto', padding: '0 1.5rem',
        fontFamily: "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif",
        color: '#1a1a1a', lineHeight: 1.5, fontSize: '13px',
      }}>

        {/* ── HEADER ── */}
        <header style={{ marginBottom: '20px', paddingBottom: '14px', borderBottom: '2.5px solid #1a1a1a' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 style={{ fontSize: '26px', fontWeight: 800, letterSpacing: '-0.03em', color: '#1a1a1a', lineHeight: 1.1 }}>
                Kennedy Chinedu Osueke
              </h1>
              <p style={{ fontSize: '14px', color: '#555', marginTop: '3px', fontWeight: 500 }}>
                Full Stack Engineer
              </p>
            </div>
            <div style={{ textAlign: 'right', fontSize: '12px', color: '#555', lineHeight: 1.7 }}>
              <div>kosueke48@gmail.com</div>
              <div>Owerri, Nigeria</div>
              <div style={{ color: '#1a1a1a', fontWeight: 500 }}>github.com/kenn-Os</div>
            </div>
          </div>
        </header>

        {/* ── SUMMARY ── */}
        <Section title="Professional Summary">
          <p style={{ color: '#333', lineHeight: 1.7 }}>
            Full-stack engineer specialising in building scalable web applications, healthcare platforms, and 
            design-driven digital products. Proficient in Next.js, React, TypeScript, Supabase, and modern 
            frontend technologies. Strong background in graphic design and UI/UX with experience in Canva, 
            Adobe XD, and Figma. Focused on creating intuitive user experiences and maintainable, 
            production-ready systems.
          </p>
        </Section>

        {/* ── EXPERIENCE ── */}
        <Section title="Experience">
          <ExpItem
            role="Full Stack Engineer"
            company="Independent / Freelance"
            year="2026 — Present"
            points={[
              'Building high-impact web products for tech startups and scale-ups using Next.js, Supabase, and PostgreSQL',
              'Architecting full-stack applications end-to-end — from database design and API development to responsive frontend interfaces',
              'Delivering production-ready solutions with a focus on performance, accessibility, and long-term maintainability',
            ]}
          />
          <ExpItem
            role="Full Stack Developer"
            company="HealthTech Startup"
            year="2026"
            points={[
              'Designed and shipped a FHIR-compliant patient portal from scratch, enabling secure cross-border health record access',
              'Implemented encrypted storage and row-level security policies for Protected Health Information (PHI)',
              'Reduced patient onboarding time by 74% across partner hospital systems',
            ]}
          />
          <ExpItem
            role="Graphic Designer / Web Designer"
            company="Freelance"
            year="2025"
            points={[
              'Crafted brand identities, marketing materials, and responsive web designs for diverse clients',
              'Delivered pixel-perfect designs optimised for both web and print using industry-standard tools',
              'Collaborated directly with stakeholders to translate business requirements into visual solutions',
            ]}
          />
          <ExpItem
            role="UI/UX Designer"
            company="Freelance"
            year="2024"
            points={[
              'Designed intuitive user interfaces and interactive prototypes using Canva, Adobe XD, and Figma',
              'Conducted user research, created wireframes, and iterated on designs based on usability feedback',
            ]}
          />
          <ExpItem
            role="Frontend Developer"
            company="Freelance"
            year="2024"
            last
            points={[
              'Built responsive, accessible web interfaces and reusable component libraries with React and Next.js',
              'Implemented modern frontend architectures with TypeScript, Tailwind CSS, and Framer Motion',
            ]}
          />
        </Section>

        {/* ── PROJECTS ── */}
        <Section title="Selected Projects">
          <div style={{ display: 'grid', gap: '10px' }}>
            <ProjectItem
              name="MedWallet"
              tech="Next.js · Supabase · PostgreSQL · FHIR R4 · Tailwind CSS"
              desc="Portable global medical record wallet enabling secure cross-border access to patient health records using FHIR standards. Reduced onboarding time by 74%."
            />
            <ProjectItem
              name="RentProof"
              tech="Next.js · TypeScript · Supabase · Tailwind CSS"
              desc="Neutral rent verification platform generating legally structured, time-stamped, mutually confirmed rent receipts without bank intermediaries."
            />
            <ProjectItem
              name="Stratiq"
              tech="Next.js · TypeScript · Supabase · Chart.js"
              desc="Decision intelligence platform for modelling complex choices, simulating scenarios, and analysing risk with weighted scoring algorithms."
            />
            <ProjectItem
              name="Express Couriers"
              tech="HTML · CSS · JavaScript · SCSS"
              desc="Professional courier service website with responsive design, shipment tracking interface, and service booking functionality."
            />
            <ProjectItem
              name="Dictionary"
              tech="Python · Tkinter · JSON · REST API"
              desc="Dual-mode GUI dictionary with 50K+ offline words and online API lookup for definitions, synonyms, and phonetics."
            />
            <ProjectItem
              name="Wedding Invitation"
              tech="Next.js · Tailwind CSS · Supabase"
              desc="Digital wedding invitation with RSVP functionality, real-time guest tracking, and interactive event timeline."
            />
          </div>
        </Section>

        {/* ── SKILLS ── */}
        <Section title="Technical Skills">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 24px' }}>
            <SkillRow label="Frontend" value="React, Next.js, TypeScript, Tailwind CSS, Framer Motion" />
            <SkillRow label="Backend" value="Node.js, Supabase, PostgreSQL, Prisma, REST & GraphQL APIs" />
            <SkillRow label="Design" value="Canva, Adobe XD, Figma, UI/UX Design, Design Systems" />
            <SkillRow label="DevOps & Tools" value="Git, GitHub Actions, Vercel, VS Code" />
          </div>
        </Section>

        {/* ── FOOTER ── */}
        <div style={{
          marginTop: '20px', paddingTop: '10px', borderTop: '1px solid #ddd',
          fontSize: '11px', color: '#999', textAlign: 'center',
        }}>
          Kennedy Chinedu Osueke · Full Stack Engineer · Updated March 2026
        </div>
      </div>
    </>
  )
}

/* ── Helper Components ── */

function Section({ title, children }) {
  return (
    <section style={{ marginBottom: '18px' }}>
      <h2 style={{
        fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase',
        color: '#888', marginBottom: '8px', paddingBottom: '4px', borderBottom: '1px solid #e5e5e5',
      }}>
        {title}
      </h2>
      {children}
    </section>
  )
}

function ExpItem({ role, company, year, points, last }) {
  return (
    <div style={{ marginBottom: last ? 0 : '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#1a1a1a' }}>{role}</h3>
        <span style={{ fontSize: '12px', color: '#888', flexShrink: 0 }}>{year}</span>
      </div>
      <p style={{ fontSize: '12.5px', color: '#c0392b', fontWeight: 500, marginTop: '1px' }}>{company}</p>
      <ul style={{ marginTop: '4px', paddingLeft: '16px', color: '#444', fontSize: '12.5px', lineHeight: 1.65 }}>
        {points.map((p, i) => <li key={i}>{p}</li>)}
      </ul>
    </div>
  )
}

function ProjectItem({ name, tech, desc }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
        <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#1a1a1a' }}>{name}</h3>
        <span style={{ fontSize: '11px', color: '#888', flexShrink: 0, whiteSpace: 'nowrap' }}>{tech}</span>
      </div>
      <p style={{ fontSize: '12px', color: '#555', marginTop: '1px', lineHeight: 1.6 }}>{desc}</p>
    </div>
  )
}

function SkillRow({ label, value }) {
  return (
    <div style={{ fontSize: '12.5px', lineHeight: 1.6 }}>
      <span style={{ fontWeight: 700, color: '#1a1a1a' }}>{label}: </span>
      <span style={{ color: '#444' }}>{value}</span>
    </div>
  )
}
