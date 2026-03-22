/**
 * Navbar.jsx
 * Sticky glassmorphism navigation bar with:
 * - Logo initials "KY"
 * - Smooth scroll nav links
 * - Active section highlighting via IntersectionObserver
 * - Mobile hamburger menu
 */
import { useState, useEffect } from 'react';
import './Navbar.css';

const NAV_LINKS = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Fitness', href: '#fitness' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    // Add glass background on scroll
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Track active section for nav highlighting
    useEffect(() => {
        const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
        const observers = sectionIds.map((id) => {
            const el = document.getElementById(id);
            if (!el) return null;

            const obs = new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
                { threshold: 0.4 }
            );
            obs.observe(el);
            return obs;
        });

        return () => observers.forEach((o) => o?.disconnect());
    }, []);

    const handleNavClick = () => setMenuOpen(false);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="navbar__inner container">
                {/* Logo */}
                <a href="#hero" className="navbar__logo">
                    <span>KY</span>
                </a>

                {/* Desktop nav links */}
                <ul className="navbar__links">
                    {NAV_LINKS.map(({ label, href }) => (
                        <li key={label}>
                            <a
                                href={href}
                                className={`navbar__link ${activeSection === href.replace('#', '') ? 'active' : ''}`}
                            >
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* CTA Button */}
                <a href="#contact" className="btn btn-primary navbar__cta">
                    Hire Me
                </a>

                {/* Mobile hamburger */}
                <button
                    className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span /><span /><span />
                </button>
            </div>

            {/* Mobile menu */}
            <div className={`navbar__mobile-menu ${menuOpen ? 'open' : ''}`}>
                {NAV_LINKS.map(({ label, href }) => (
                    <a key={label} href={href} className="navbar__mobile-link" onClick={handleNavClick}>
                        {label}
                    </a>
                ))}
                <a href="#contact" className="btn btn-primary" onClick={handleNavClick}>
                    Hire Me
                </a>
            </div>
        </nav>
    );
};

export default Navbar;
