/**
 * Hero.jsx
 * Full-screen landing section with animated typewriter,
 * particle-like background grid, and CTA buttons.
 */
import useTypewriter from '../../hooks/useTypewriter';
import './Hero.css';

const ROLES = [
    'Full Stack Developer',
    'Programmer Analyst',
    'Fitness Model',
    'Fitness Advisor',
    'WNBF Competitor',
];

const Hero = () => {
    const typedText = useTypewriter(ROLES);

    return (
        <section id="hero" className="hero">
            {/* Animated background grid */}
            <div className="hero__grid" aria-hidden="true" />

            {/* Glow orbs */}
            <div className="hero__orb hero__orb--1" aria-hidden="true" />
            <div className="hero__orb hero__orb--2" aria-hidden="true" />

            <div className="container hero__content">
                {/* Badge */}
                <div className="hero__badge">
                    <span className="hero__badge-dot" />
                    Available for opportunities
                </div>

                {/* Main heading */}
                <h1 className="hero__name">
                    Hi, I'm <span className="gradient-text">Kritik Yadav</span>
                </h1>

                {/* Typewriter role */}
                <div className="hero__role">
                    <span className="hero__role-text">{typedText}</span>
                    <span className="hero__cursor">|</span>
                </div>

                {/* Description */}
                <p className="hero__description">
                    Full-Stack Developer with <strong>4+ years</strong> of industry experience building
                    scalable healthcare products. Off the keyboard — WNBF-competing fitness model
                    and personal trainer based in India.
                </p>

                {/* Stats row */}
                <div className="hero__stats">
                    <div className="hero__stat">
                        <span className="hero__stat-value">4+</span>
                        <span className="hero__stat-label">Years Experience</span>
                    </div>
                    <div className="hero__stat-divider" />
                    <div className="hero__stat">
                        <span className="hero__stat-value">WNBF</span>
                        <span className="hero__stat-label">Competitor</span>
                    </div>
                    <div className="hero__stat-divider" />
                    <div className="hero__stat">
                        <span className="hero__stat-value">4th</span>
                        <span className="hero__stat-label">India Placement</span>
                    </div>
                </div>

                {/* CTA Buttons */}
                <div className="hero__actions">
                    <a href="#projects" className="btn btn-primary">
                        View My Work
                    </a>
                    <a href="#contact" className="btn btn-outline">
                        Get In Touch
                    </a>
                    <a
                        href="https://www.instagram.com/kritikyadav/"
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline hero__insta"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                        </svg>
                        Instagram
                    </a>
                </div>
            </div>

            {/* Scroll indicator */}
            <a href="#about" className="hero__scroll-indicator" aria-label="Scroll down">
                <span />
            </a>
        </section>
    );
};

export default Hero;
