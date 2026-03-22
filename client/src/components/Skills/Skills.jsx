/**
 * Skills.jsx
 * Animated skill cards grouped by category (Frontend, Backend, Tools, Security).
 * Each card reveals on scroll using the `reveal` CSS class.
 */
import './Skills.css';

const SKILL_CATEGORIES = [
    {
        category: 'Frontend',
        icon: '🎨',
        color: 'accent',
        skills: ['React', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'jQuery', 'Bootstrap'],
    },
    {
        category: 'Backend',
        icon: '⚙️',
        color: 'accent',
        skills: ['Node.js', 'Express.js', 'PHP / Laravel', 'REST APIs', 'PostgreSQL', 'MySQL'],
    },
    {
        category: 'Security & Auth',
        icon: '🔐',
        color: 'accent-2',
        skills: ['Auth0 SSO', 'Microsoft Login (SSO)', 'SQL Injection Prevention', 'HTML Purifier (XSS)', 'CORS / Helmet'],
    },
    {
        category: 'Tools & Workflow',
        icon: '🛠️',
        color: 'accent',
        skills: ['Git / GitHub', 'Postman', 'VS Code', 'Linux CLI', 'Nodemon', 'npm'],
    },
];

const SkillCard = ({ category, icon, color, skills }) => (
    <div className={`skill-card skill-card--${color} reveal`}>
        <div className="skill-card__header">
            <span className="skill-card__icon">{icon}</span>
            <h3 className="skill-card__title">{category}</h3>
        </div>
        <ul className="skill-card__list">
            {skills.map((skill) => (
                <li key={skill} className="skill-card__item">
                    <span className="skill-card__dot" />
                    {skill}
                </li>
            ))}
        </ul>
    </div>
);

const Skills = () => {
    return (
        <section id="skills" className="skills section">
            <div className="container">
                <div className="skills__header reveal">
                    <span className="section-label">What I Know</span>
                    <h2 className="section-title">Technical <span>Skills</span></h2>
                    <p className="section-subtitle">
                        Technologies and tools I've worked with across 4+ years of full-stack development
                        in the healthcare technology space.
                    </p>
                </div>

                <div className="skills__grid">
                    {SKILL_CATEGORIES.map((cat) => (
                        <SkillCard key={cat.category} {...cat} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
