import React, { useState } from 'react';
import './Projects.css';
import smartStockImg from '../assets/smartstock-ui.jpg';
import hackSphereImg from '../assets/hacksphere-ui.jpg';
import project1Img from '../assets/project_1_img_new.png';
import project2Img from '../assets/project_2_img_new.png';
import project3Img from '../assets/Book Fair Reservation System UI2.png';
import project4Img from '../assets/Binkeyit app UI.png';

const projectsData = [
    {
        id: 1,
        title: 'SmartStock — Inventory & Sales',
        category: 'Enterprise / Java',
        architecture: 'Layered Architecture',
        status: 'In Progress',
        isLive: false,
        period: '2026',
        description: 'Full-stack retail management platform with multi-role RBAC, barcode catalogs, supplier POs, POS invoicing, transaction-safe stock updates, and PDF/CSV exports.',
        techStack: ['Java', 'Spring Boot', 'Spring Security', 'React.js', 'MySQL', 'Swagger', 'Docker'],
        githubLink: 'https://github.com/nadeera-se22018/SmartStock.git',
        liveDemo: '#',
        image: smartStockImg
    },
    {
        id: 2,
        title: 'HackSphere — Hackathon Platform',
        category: 'Microservices',
        architecture: 'Distributed Microservices',
        status: 'Completed',
        isLive: false,
        period: 'Jun – Jul 2026',
        description: 'Distributed hackathon platform with 4 backend services across Node.js, FastAPI, and .NET Core, featuring real-time SignalR leaderboards, Redis caching, and judging panels.',
        techStack: ['Node.js', 'FastAPI', '.NET Core', 'Next.js', 'RTK Query', 'PostgreSQL', 'MongoDB', 'Redis', 'SignalR', 'Azure'],
        githubLink: 'https://github.com/nadeera-se22018/hacksphere-platform',
        liveDemo: '#',
        image: hackSphereImg
    },
    {
        id: 3,
        title: 'LankaGrocery — Online Grocery',
        category: 'Full-Stack',
        architecture: 'MERN + OAuth 2.0',
        status: 'Live',
        isLive: true,
        period: 'Apr – Jun 2026',
        description: 'Full-stack MERN e-commerce grocery platform for Sri Lanka featuring mobile-first UI, product filtering, dynamic cart/checkout flows, Google OAuth 2.0, and Cloudinary.',
        techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'Zustand', 'Cloudinary', 'Google OAuth', 'Vercel'],
        githubLink: 'https://github.com/nadeera-se22018/LankaGrocery.git',
        liveDemo: 'https://lankagrocery.vercel.app/',
        image: project1Img
    },
    {
        id: 4,
        title: 'LkTranslaterAI — AI Translator',
        category: 'AI / GenAI',
        architecture: 'Dual-LLM Inference',
        status: 'Live',
        isLive: true,
        period: 'Apr – May 2026',
        description: 'Low-latency AI translation web app integrating Google Gemini and Groq inference engines with a glassmorphism UI, Redux state management, and persistent history.',
        techStack: ['React', 'Redux', 'Tailwind CSS', 'Vite', 'Node.js', 'Google Gemini API', 'Groq API', 'REST APIs'],
        githubLink: 'https://github.com/nadeera-se22018/ai-translator-mern.git',
        liveDemo: 'https://lk-translater-ai.vercel.app/',
        image: project2Img
    },
    {
        id: 5,
        title: 'Book Fair Reservation System',
        category: 'Enterprise / Java',
        architecture: 'RESTful Backend',
        status: 'Completed',
        isLive: false,
        period: '2025',
        description: 'Robust backend-focused reservation system featuring core stall booking logic, validation workflows, and automated QR code generation.',
        techStack: ['Java', 'Spring Boot', 'REST APIs'],
        githubLink: 'https://github.com/nadeera-se22018/sa-project.git',
        liveDemo: '#',
        image: project3Img
    },
    {
        id: 6,
        title: 'BinkeyitApp — E-Commerce',
        category: 'Full-Stack',
        architecture: 'MERN Stack',
        status: 'Completed',
        isLive: false,
        period: '2025',
        description: 'Comprehensive full-stack e-commerce platform delivering seamless product browsing, cart management, and end-to-end shopping experiences.',
        techStack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
        githubLink: 'https://github.com/nadeera-se22018/BinkeyitApp.git',
        liveDemo: '#',
        image: project4Img
    }
];

const filterCategories = ['All', 'Enterprise / Java', 'Microservices', 'Full-Stack', 'AI / GenAI'];

const Projects = () => {
    const [activeFilter, setActiveFilter] = useState('All');
    const [previewProject, setPreviewProject] = useState(null);

    const filteredProjects = activeFilter === 'All'
        ? projectsData
        : projectsData.filter(project => project.category === activeFilter);

    return (
        <section className="projects" id="projects">
            <div className="container">
                <div className="section-header align-center" style={{ textAlign: 'center' }}>
                    <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
                    <p className="section-subtitle">Enterprise systems, distributed microservices, and full-stack applications</p>
                </div>

                {/* Filter Pills */}
                <div className="project-filters" role="tablist" aria-label="Filter projects by category">
                    {filterCategories.map(category => (
                        <button
                            key={category}
                            type="button"
                            role="tab"
                            aria-selected={activeFilter === category}
                            className={`filter-pill ${activeFilter === category ? 'active' : ''}`}
                            onClick={() => setActiveFilter(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="projects-grid">
                    {filteredProjects.map((project, index) => (
                        <div className="project-card" key={project.id}>
                            <div
                                className="project-image-container"
                                onClick={() => setPreviewProject(project)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setPreviewProject(project); }}
                                aria-label={`Preview ${project.title} UI`}
                            >
                                <span className="project-index">0{index + 1}</span>
                                <span className={`project-status-badge ${project.status === 'In Progress' ? 'status-progress' : project.isLive ? 'status-live' : 'status-done'}`}>
                                    {(project.status === 'In Progress' || project.isLive) && <span className="status-dot"></span>}
                                    {project.status}
                                </span>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="project-image"
                                />
                                <div className="project-image-overlay">
                                    <span className="preview-chip">
                                        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="15 3 21 3 21 9"></polyline>
                                            <polyline points="9 21 3 21 3 15"></polyline>
                                            <line x1="21" y1="3" x2="14" y2="10"></line>
                                            <line x1="3" y1="21" x2="10" y2="14"></line>
                                        </svg>
                                        Inspect UI
                                    </span>
                                </div>
                            </div>

                            <div className="project-content">
                                <div className="project-meta-row">
                                    <span className="project-arch-tag">{project.architecture}</span>
                                    <span className="project-period">{project.period}</span>
                                </div>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>

                                <div className="project-tech-stack">
                                    {project.techStack.map((tech, i) => (
                                        <span className="tech-badge" key={i}>{tech}</span>
                                    ))}
                                </div>

                                <div className="project-actions">
                                    <a href={project.githubLink} className="p-btn p-btn-primary" target="_blank" rel="noopener noreferrer">
                                        <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                        GitHub
                                    </a>
                                    {project.liveDemo && project.liveDemo !== '#' && (
                                        <a href={project.liveDemo} className="p-btn p-btn-secondary" target="_blank" rel="noopener noreferrer">
                                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                                <polyline points="15 3 21 3 21 9"></polyline>
                                                <line x1="10" y1="14" x2="21" y2="3"></line>
                                            </svg>
                                            Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* UI Preview Modal */}
            {previewProject && (
                <div className="project-modal-backdrop" onClick={() => setPreviewProject(null)} role="dialog" aria-modal="true" aria-label={previewProject.title}>
                    <div className="project-modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="project-modal-header">
                            <div>
                                <span className="project-arch-tag">{previewProject.architecture}</span>
                                <h3 className="project-modal-title">{previewProject.title}</h3>
                            </div>
                            <button type="button" className="project-modal-close" onClick={() => setPreviewProject(null)} aria-label="Close preview">
                                &times;
                            </button>
                        </div>
                        <div className="project-modal-image-wrap">
                            <img src={previewProject.image} alt={previewProject.title} className="project-modal-image" />
                        </div>
                        <p className="project-modal-desc">{previewProject.description}</p>
                        <div className="project-modal-footer">
                            <a href={previewProject.githubLink} className="p-btn p-btn-primary" target="_blank" rel="noopener noreferrer">
                                View Source on GitHub
                            </a>
                            {previewProject.liveDemo && previewProject.liveDemo !== '#' && (
                                <a href={previewProject.liveDemo} className="p-btn p-btn-secondary" target="_blank" rel="noopener noreferrer">
                                    Open Live Site
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Projects;
