import React from 'react';
import './AboutMe.css';
import aboutPhoto from '../assets/about-photo.png';

const AboutMe = () => {
    return (
        <section className="about-me" id="about">
            <div className="container">
                <div className="section-header align-center">
                    <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
                </div>

                <div className="about-content">
                    <div className="about-card">
                        <p className="about-text">
                            I am Kasun Nadeera, a <span className="highlight-text">Software Engineer</span> and final-year <span className="highlight-text">B.Sc. (Hons.) Software Engineering</span> undergraduate at the University of Kelaniya, with hands-on industry experience building enterprise ERP solutions at <span className="highlight-text">Navitsa Technologies</span> using C#, .NET, and SQL Server.
                        </p>
                        <p className="about-text">
                            Beyond enterprise systems, I design and deploy <span className="highlight-text">scalable full-stack web applications</span> and <span className="highlight-text">distributed microservices</span> across Java/Spring Boot, Node.js, FastAPI, React, and Next.js—combining clean architecture with responsive, high-impact user experiences.
                        </p>
                    </div>
                    <div className="about-image-wrapper">
                        <div className="about-image-aura"></div>
                        <div className="about-image-ring">
                            <img src={aboutPhoto} alt="About Kasun Nadeera" className="about-image" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default AboutMe;
