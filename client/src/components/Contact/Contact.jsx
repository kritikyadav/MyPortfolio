/**
 * Contact.jsx
 * Contact form section that POSTs to the Node/Express backend API.
 * Manages form state, submission, loading, and success/error feedback.
 */
import { useState } from 'react';
import { submitContactForm } from '../../services/api';
import './Contact.css';

const INITIAL_STATE = { name: '', email: '', message: '' };

const CONTACT_INFO = [
    { icon: '📧', label: 'Email', value: 'kritikyadav2810@gmail.com', href: 'mailto:kritikyadav2810@gmail.com' },
    { icon: '📸', label: 'Instagram', value: '@kritikyadav', href: 'https://www.instagram.com/kritikyadav/' },
    { icon: '💼', label: 'Company', value: 'Meditab Software Pvt. Ltd.', href: null },
];

const Contact = () => {
    const [formData, setFormData] = useState(INITIAL_STATE);
    const [status, setStatus] = useState('idle'); // idle | loading | success | error
    const [errorMsg, setErrorMsg] = useState('');

    /** Update a single field */
    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    /** Submit the form */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMsg('');

        try {
            await submitContactForm(formData);
            setStatus('success');
            setFormData(INITIAL_STATE);
        } catch (err) {
            const msg = err.response?.data?.message || 'Something went wrong. Please try again.';
            setErrorMsg(msg);
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="contact section">
            <div className="contact__bg" aria-hidden="true" />

            <div className="container">
                <div className="contact__header reveal">
                    <span className="section-label">Get In Touch</span>
                    <h2 className="section-title">Let's <span>Connect</span></h2>
                    <p className="section-subtitle">
                        Whether you want to collaborate on a project, discuss an opportunity,
                        or just talk fitness — my inbox is always open.
                    </p>
                </div>

                <div className="contact__grid">
                    {/* Left: info panel */}
                    <div className="contact__info reveal">
                        <h3 className="contact__info-title">Reach Me Directly</h3>

                        <div className="contact__info-items">
                            {CONTACT_INFO.map(({ icon, label, value, href }) => (
                                <div key={label} className="contact__info-item">
                                    <span className="contact__info-icon">{icon}</span>
                                    <div>
                                        <p className="contact__info-label">{label}</p>
                                        {href ? (
                                            <a href={href} target={href.startsWith('http') ? '_blank' : undefined}
                                                rel="noreferrer" className="contact__info-value contact__info-link">
                                                {value}
                                            </a>
                                        ) : (
                                            <p className="contact__info-value">{value}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Availability note */}
                        <div className="contact__availability">
                            <span className="contact__avail-dot" />
                            <p>Open to full-time roles, freelance, and collaborations.</p>
                        </div>
                    </div>

                    {/* Right: form */}
                    <form className="contact__form glass-card reveal" onSubmit={handleSubmit} noValidate>
                        <div className="form-field">
                            <label htmlFor="name" className="form-label">Your Name</label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                className="form-input"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                disabled={status === 'loading'}
                            />
                        </div>

                        <div className="form-field">
                            <label htmlFor="email" className="form-label">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                className="form-input"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                disabled={status === 'loading'}
                            />
                        </div>

                        <div className="form-field">
                            <label htmlFor="message" className="form-label">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                className="form-input form-textarea"
                                placeholder="Tell me about your project or just say hi..."
                                rows={5}
                                value={formData.message}
                                onChange={handleChange}
                                required
                                disabled={status === 'loading'}
                            />
                        </div>

                        {/* Success toast */}
                        {status === 'success' && (
                            <div className="form-toast form-toast--success">
                                ✅ Message sent! I'll get back to you soon.
                            </div>
                        )}

                        {/* Error toast */}
                        {status === 'error' && (
                            <div className="form-toast form-toast--error">
                                ❌ {errorMsg}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary contact__submit"
                            disabled={status === 'loading'}
                        >
                            {status === 'loading' ? 'Sending…' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
