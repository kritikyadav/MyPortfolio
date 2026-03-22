/**
 * About.jsx
 * Bio section presenting Kritik's dual identity:
 * Software Engineer by day, Fitness Model by passion.
 * Displays key personal info, stats, and dual role cards.
 */
import './About.css';

const PERSONAL_INFO = [
    { label: 'Date of Birth', value: 'October 28, 1999' },
    { label: 'Email', value: 'kritikyadav2810@gmail.com', link: 'mailto:kritikyadav2810@gmail.com' },
    { label: 'Current Role', value: 'Programmer Analyst @ Meditab' },
    { label: 'Experience', value: '4+ Years Full Stack' },
    { label: 'Location', value: 'India' },
    { label: 'Instagram', value: '@kritikyadav', link: 'https://www.instagram.com/kritikyadav/' },
];

const About = () => {
    return (
        <section id="about" className="about section">
            <div className="container">
                {/* Section Header */}
                <div className="about__header reveal">
                    <span className="section-label">About Me</span>
                    <h2 className="section-title">Two Worlds, <span>One Drive</span></h2>
                    <p className="section-subtitle">
                        Disciplined in both code and competition — I bring the same relentless focus
                        from the weight room to every line of code I write.
                    </p>
                </div>

                {/* Main grid layout */}
                <div className="about__grid">
                    {/* Left – Bio cards */}
                    <div className="about__cards reveal">
                        {/* Dev card */}
                        <div className="about__role-card about__role-card--dev">
                            <div className="about__role-icon">⌨️</div>
                            <h3>The Developer</h3>
                            <p>
                                Full-Stack Programmer Analyst at <strong>Meditab Software</strong>, working on
                                <strong> QuickCap</strong> — a complex IPA/TPA/MSO management platform serving
                                UB Healthcare clients. I've integrated SSO systems, built UB04 claims workflows,
                                and hardened security across the entire product.
                            </p>
                        </div>

                        {/* Fitness card */}
                        <div className="about__role-card about__role-card--fitness">
                            <div className="about__role-icon">🏆</div>
                            <h3>The Athlete</h3>
                            <p>
                                WNBF-competing Men's Physique athlete with a <strong>4th place finish</strong> at
                                the India show. I train clients at the gym while managing full-time onsite work —
                                proof that discipline and structure conquer any schedule.
                            </p>
                        </div>
                    </div>

                    {/* Right – Personal info */}
                    <div className="about__info reveal">
                        <h3 className="about__info-title">Personal Info</h3>
                        <ul className="about__info-list">
                            {PERSONAL_INFO.map(({ label, value, link }) => (
                                <li key={label} className="about__info-item">
                                    <span className="about__info-label">{label}</span>
                                    {link ? (
                                        <a href={link} target={link.startsWith('http') ? '_blank' : undefined}
                                            rel="noreferrer" className="about__info-link">
                                            {value}
                                        </a>
                                    ) : (
                                        <span className="about__info-value">{value}</span>
                                    )}
                                </li>
                            ))}
                        </ul>

                        {/* Download CV placeholder */}
                        <a href="mailto:kritikyadav2810@gmail.com" className="btn btn-primary about__contact-btn">
                            Request Resume
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
