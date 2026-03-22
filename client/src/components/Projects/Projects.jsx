/**
 * Projects.jsx
 * Showcases notable projects with glass card design.
 * Tech tags, descriptions, and GitHub/live links per project.
 */
import './Projects.css';

const PROJECTS = [
    {
        title: 'QuickCap – Healthcare Management Platform',
        description: 'Enterprise IPA/TPA/MSO management product for UB Healthcare. Built CRUD interfaces, UB04 claims workflows, and multi-client SSO integrations. Delivered onsite for 4+ years at Meditab Software.',
        tags: ['React', 'PHP', 'Laravel', 'MySQL', 'Auth0', 'UB04'],
        badge: 'Professional',
        badgeColor: 'accent',
        links: [],
    },
    {
        title: 'Provider Directory – Multi-Client Laravel App',
        description: 'Managed and extended a multi-client Provider Directory application built in Laravel, where each client had its own distinct branded UI and configuration. Handled multiple client-specific customizations simultaneously.',
        tags: ['Laravel', 'PHP', 'MySQL', 'Multi-tenant UI'],
        badge: 'Professional',
        badgeColor: 'accent',
        links: [],
    },
    {
        title: 'SSO Integration – Auth0 & Microsoft Login',
        description: 'Integrated Auth0 Single Sign-On with a PHP application and added Microsoft Azure AD login for enterprise clients, reducing onboarding friction and improving security posture.',
        tags: ['Auth0', 'Microsoft SSO', 'PHP', 'OAuth2', 'OpenID Connect'],
        badge: 'Professional',
        badgeColor: 'accent',
        links: [],
    },
    {
        title: 'Security Hardening – XSS & SQL Injection',
        description: 'Systematically identified and remediated SQL injection vulnerabilities across an entire legacy codebase. Configured HTML Purifier to sanitize user-generated content and prevent XSS attacks.',
        tags: ['Security', 'SQL Injection', 'XSS', 'HTML Purifier', 'PHP'],
        badge: 'Security',
        badgeColor: 'accent-2',
        links: [],
    },
];

const Projects = () => {
    return (
        <section id="projects" className="projects section">
            <div className="container">
                <div className="projects__header reveal">
                    <span className="section-label">My Work</span>
                    <h2 className="section-title">Featured <span>Projects</span></h2>
                    <p className="section-subtitle">
                        A snapshot of production systems I've built, maintained, and secured
                        over 4+ years in the healthcare technology industry.
                    </p>
                </div>

                <div className="projects__grid">
                    {PROJECTS.map((project, i) => (
                        <div key={i} className="project-card glass-card reveal">
                            {/* Badge */}
                            <div className={`project-card__badge project-card__badge--${project.badgeColor}`}>
                                {project.badge}
                            </div>

                            {/* Title */}
                            <h3 className="project-card__title">{project.title}</h3>

                            {/* Description */}
                            <p className="project-card__desc">{project.description}</p>

                            {/* Tags */}
                            <div className="project-card__tags">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="project-card__tag">{tag}</span>
                                ))}
                            </div>

                            {/* Links (hidden if empty) */}
                            {project.links.length > 0 && (
                                <div className="project-card__links">
                                    {project.links.map(({ label, href }) => (
                                        <a key={label} href={href} target="_blank" rel="noreferrer"
                                            className="project-card__link">
                                            {label}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
