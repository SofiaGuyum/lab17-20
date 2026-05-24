import React from 'react';
import { aboutData } from '../data/aboutData';

function About() {
    return (
        <div className="content-card">
            <h1>{aboutData.title}</h1>
            <p style={{fontSize: "1.1rem", lineHeight: "1.5"}}>{aboutData.description}</p>
            <div style={{marginTop: "20px", background: "#e3f2fd", padding: "15px", borderRadius: "10px"}}>
                <p>📅 {aboutData.schedule}</p>
                <p style={{marginTop: "10px"}}>📖 {aboutData.history}</p>
            </div>
        </div>
    );
}

export default About;