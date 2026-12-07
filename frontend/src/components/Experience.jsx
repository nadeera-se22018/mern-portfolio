import React from 'react';
import './Experience.css';
import navitsaLogo from '../assets/navitsa-logo.png';
import uokLogo from '../assets/uok-logo.png';
import sastralayaLogo from '../assets/sastralaya-logo.jpg';

const ExternalArrowIcon = () => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="exp-link-icon">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
        <polyline points="15 3 21 3 21 9"></polyline>
        <line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>
);

const Experience = () => {
    const experienceList = [
        {
            role: 'Software Engineer Intern',
            company: 'Navitsa Technologies (Full-time)',
            url: 'https://navitsa.com/',
            logo: navitsaLogo,
            logoType: 'wide',
            period: 'Aug 2026 – Present',
            location: 'Maharagama, Sri Lanka (Hybrid)',
            highlights: [
                'Contribute to the end-to-end development and enhancement of enterprise ERP business applications using C# and .NET.',
                'Design, build, and maintain RESTful APIs to support seamless communication across internal ERP modules and external integrations.',
                'Develop and optimize SQL Server database schemas, complex queries, and stored procedures to improve data integrity and performance.',
                'Diagnose and resolve production software defects, enhance existing workflows, and collaborate with senior engineers via Git team workflows.'
            ],
            tags: ['C#', '.NET', 'ASP.NET', 'SQL Server', 'RESTful APIs', 'Git']
        }
    ];

    const educationList = [
        {
            degree: 'B.Sc. (Hons.) in Software Engineering',
            institution: 'University of Kelaniya',
            url: 'https://www.kln.ac.lk/',
            logo: uokLogo,
            logoType: 'crest',
            period: 'Apr 2024 – Present (Final Year)',
            location: 'Kelaniya, Sri Lanka',
            details: 'Specialization Domains: Net-Centric Applications, Data Science & Engineering Applications, Health Informatics Applications'
        },
        {
            degree: 'G.C.E. Advanced Level (Physical Science Stream)',
            institution: 'Ananda Sastralaya National School',
            url: 'https://sastralaya.lk/',
            logo: sastralayaLogo,
            logoType: 'crest',
            period: 'Feb 2008 – Jan 2022',
            location: 'Matugama, Sri Lanka',
            details: 'Z-Score: 1.5365'
        }
    ];

    const certifications = [
        {
            title: 'Introduction to Cloud',
            issuer: 'AWS Educate',
            url: 'https://www.credly.com/badges/264dd7dd-92cc-4c6b-8a09-18608933baae/linked_in_profile'
        },
        {
            title: 'Java Intermediate',
            issuer: 'Sololearn',
            url: 'https://www.sololearn.com/en/certificates/CC-EGM0R4JB'
        },
        {
            title: 'Kubernetes for Absolute Beginners',
            issuer: 'KodeKloud',
            url: 'https://learn.kodekloud.com/certificate/55ac2a34-994a-495b-89c8-953ebdf62d7e'
        }
    ];

    const leadership = [
        {
            role: 'Student Ambassador',
            org: 'IEEE Innovation Nation Sri Lanka',
            period: 'Apr 2025 – Mar 2026'
        },
        {
            role: 'Organizing Committee Member',
            org: 'IEEE Xtreme 19.0 Global Programming Competition',
            period: 'Sep 2025 – Oct 2025'
        },
        {
            role: 'Event Coordinator',
            org: 'Open Day 2025, Faculty of Science, University of Kelaniya',
            period: 'Apr 2025 – May 2025'
        }
    ];

    return (
        <section className="experience-section" id="experience">
            <div className="container">
                <div className="section-header align-center">
                    <h2 className="section-title">Experience & <span className="gradient-text">Education</span></h2>
                    <p className="section-subtitle">Industry experience, academic background, certifications & leadership</p>
                </div>

                {/* Professional Experience */}
                <div className="exp-block">
                    <h3 className="exp-block-heading">Professional Experience</h3>
                    <div className="exp-cards">
                        {experienceList.map((exp, idx) => (
                            <div className="exp-card glass-panel" key={idx}>
                                <div className="exp-card-header">
                                    <div className="exp-identity">
                                        <a href={exp.url} target="_blank" rel="noopener noreferrer" className={`exp-logo-badge ${exp.logoType}`} aria-label={exp.company}>
                                            <img src={exp.logo} alt={exp.company} className="exp-logo-img" />
                                        </a>
                                        <div>
                                            <h4 className="exp-role">{exp.role}</h4>
                                            <a href={exp.url} target="_blank" rel="noopener noreferrer" className="exp-company-link">
                                                <span>{exp.company}</span>
                                                <ExternalArrowIcon />
                                            </a>
                                        </div>
                                    </div>
                                    <div className="exp-meta">
                                        <span className="exp-period">{exp.period}</span>
                                        <span className="exp-location">{exp.location}</span>
                                    </div>
                                </div>
                                <ul className="exp-highlights">
                                    {exp.highlights.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                                <div className="exp-tags">
                                    {exp.tags.map((tag, i) => (
                                        <span className="exp-tag" key={i}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Education & Credentials Grid */}
                <div className="exp-two-col">
                    {/* Education */}
                    <div className="exp-block">
                        <h3 className="exp-block-heading">Education</h3>
                        <div className="exp-stack">
                            {educationList.map((edu, idx) => (
                                <div className="exp-card glass-panel" key={idx}>
                                    <div className="exp-card-header">
                                        <div className="exp-identity">
                                            <a href={edu.url} target="_blank" rel="noopener noreferrer" className={`exp-logo-badge ${edu.logoType}`} aria-label={edu.institution}>
                                                <img src={edu.logo} alt={edu.institution} className="exp-logo-img" />
                                            </a>
                                            <div>
                                                <h4 className="exp-role">{edu.degree}</h4>
                                                <a href={edu.url} target="_blank" rel="noopener noreferrer" className="exp-company-link">
                                                    <span>{edu.institution}</span>
                                                    <ExternalArrowIcon />
                                                </a>
                                            </div>
                                        </div>
                                        <div className="exp-meta">
                                            <span className="exp-period">{edu.period}</span>
                                            <span className="exp-location">{edu.location}</span>
                                        </div>
                                    </div>
                                    <p className="exp-details">{edu.details}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications & Leadership */}
                    <div className="exp-block">
                        <h3 className="exp-block-heading">Certifications & Leadership</h3>
                        <div className="exp-stack">
                            <div className="exp-card glass-panel">
                                <h4 className="exp-sub-title">Certifications</h4>
                                <ul className="exp-compact-list">
                                    {certifications.map((cert, idx) => (
                                        <li key={idx}>
                                            <a href={cert.url} target="_blank" rel="noopener noreferrer" className="exp-cert-link">
                                                <span className="exp-item-primary">{cert.title}</span>
                                                <ExternalArrowIcon />
                                            </a>
                                            <span className="exp-item-secondary">{cert.issuer}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="exp-card glass-panel">
                                <h4 className="exp-sub-title">Leadership & Volunteering</h4>
                                <ul className="exp-compact-list">
                                    {leadership.map((item, idx) => (
                                        <li key={idx}>
                                            <span className="exp-item-primary">{item.role} — {item.org}</span>
                                            <span className="exp-item-secondary">{item.period}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
