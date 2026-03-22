/**
 * Experience.jsx
 * Vertical timeline showing work history.
 * Kritik's 4+ year career at Meditab Software on QuickCap.
 */
import './Experience.css';

const EXPERIENCE = [
    {
        company: 'Meditab Software Pvt. Ltd.',
        role: 'Programmer Analyst – Full Stack',
        period: '2021 – Present · 4+ Years',
        location: 'India (Onsite)',
        product: 'QuickCap – IPA / TPA / MSO Management Platform (UB Healthcare)',
        color: 'accent',
        highlights: [
            'Built and maintained numerous CRUD interfaces for complex healthcare data management in the QuickCap product.',
            'Integrated SSO providers including Auth0 (PHP) and Microsoft Login, improving enterprise client onboarding.',
            'Developed UB04 claims processing workflows, a critical component of the UB Healthcare billing system.',
            'Managed a multi-client Laravel project (Provider Directory) with distinct branded UIs per client.',
            'Identified and eliminated SQL injection vulnerabilities across the entire codebase through systematic code review.',
            'Configured HTML Purifier to neutralize XSS attack vectors, significantly hardening application security.',
        ],
        tags: ['React', 'PHP', 'Laravel', 'Node.js', 'MySQL', 'Auth0', 'SSO', 'UB04'],
    },
];

const Experience = () => {
    return (
        <section id="experience" className="experience section">
            <div className="container">
                <div className="experience__header reveal">
                    <span className="section-label">Career</span>
                    <h2 className="section-title">Work <span>Experience</span></h2>
                    <p className="section-subtitle">
                        Building production-grade healthcare software that real companies and patients depend on.
                    </p>
                </div>

                <div className="timeline">
                    {EXPERIENCE.map((exp, i) => (
                        <div key={i} className={`timeline__item reveal`}>
                            {/* Timeline dot and line */}
                            <div className="timeline__connector">
                                <div className={`timeline__dot timeline__dot--${exp.color}`} />
                                <div className="timeline__line" />
                            </div>

                            {/* Card */}
                            <div className={`timeline__card glass-card`}>
                                {/* Header */}
                                <div className="timeline__card-header">
                                    <div>
                                        <h3 className="timeline__role">{exp.role}</h3>
                                        <p className="timeline__company">{exp.company}</p>
                                    </div>
                                    <div className="timeline__meta">
                                        <span className="timeline__badge">{exp.period}</span>
                                        <span className="timeline__location">📍 {exp.location}</span>
                                    </div>
                                </div>

                                {/* Product label */}
                                <div className="timeline__product">
                                    <span>🏢</span> {exp.product}
                                </div>

                                {/* Highlights */}
                                <ul className="timeline__highlights">
                                    {exp.highlights.map((h, j) => (
                                        <li key={j} className="timeline__highlight-item">
                                            <span className="timeline__check">✓</span>
                                            {h}
                                        </li>
                                    ))}
                                </ul>

                                {/* Tech tags */}
                                <div className="timeline__tags">
                                    {exp.tags.map((tag) => (
                                        <span key={tag} className="timeline__tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
