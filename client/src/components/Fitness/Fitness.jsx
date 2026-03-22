/**
 * Fitness.jsx
 * Showcases Kritik's identity as a WNBF competitor, Men's Physique athlete,
 * and personal fitness advisor/trainer.
 * Uses the coral/red accent color (--color-accent-2) to visually differentiate
 * this section from the tech sections.
 */
import './Fitness.css';

const ACHIEVEMENTS = [
    {
        icon: '🏆',
        title: 'WNBF Competitor',
        description: 'Competed in WNBF (World Natural Bodybuilding Federation) in the Men\'s Physique category — a testament to years of disciplined natural training.',
    },
    {
        icon: '🥇',
        title: '4th Place – India Show',
        description: 'Achieved 4th place at the WNBF India show in Men\'s Physique, competing among the country\'s top natural physique athletes.',
    },
    {
        icon: '💪',
        title: 'Personal Trainer',
        description: 'Trained multiple clients in the gym to help them achieve their dream physique, delivering real, measurable results through structured programming.',
    },
    {
        icon: '⏱️',
        title: 'Full-Time Discipline',
        description: 'Balanced competing and coaching while working full-time in an onsite role with no WFH — proof that elite discipline transcends boundaries.',
    },
];

const Fitness = () => {
    return (
        <section id="fitness" className="fitness section">
            {/* Background accent */}
            <div className="fitness__bg" aria-hidden="true" />

            <div className="container">
                <div className="fitness__header reveal">
                    <span className="section-label fitness__label">Beyond The Screen</span>
                    <h2 className="section-title">
                        Athlete &amp; <span className="fitness__accent">Fitness Advisor</span>
                    </h2>
                    <p className="section-subtitle">
                        When I'm not architecting software, I'm competing on stage and transforming lives
                        through fitness coaching. Same principles, different arena.
                    </p>
                </div>

                {/* Achievement cards grid */}
                <div className="fitness__grid">
                    {ACHIEVEMENTS.map(({ icon, title, description }) => (
                        <div key={title} className="fitness__card reveal">
                            <div className="fitness__card-icon">{icon}</div>
                            <h3 className="fitness__card-title">{title}</h3>
                            <p className="fitness__card-desc">{description}</p>
                        </div>
                    ))}
                </div>

                {/* Big quote callout */}
                <div className="fitness__quote reveal">
                    <blockquote>
                        "The same discipline that builds a competition physique builds great software.
                        Consistency, patience, and pushing past the limit."
                    </blockquote>
                    <cite>— Kritik Yadav</cite>
                </div>

                {/* Instagram CTA */}
                <div className="fitness__cta reveal">
                    <a
                        href="https://www.instagram.com/kritikyadav/"
                        target="_blank"
                        rel="noreferrer"
                        className="btn fitness__btn"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                        </svg>
                        Follow My Fitness Journey
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Fitness;
