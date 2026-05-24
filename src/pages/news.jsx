import React from 'react';
import { newsData } from '../data/newsData';

function News() {
    return (
        <div className="content-card">
            <h1>{newsData.title}</h1>
            <ul style={{fontSize: "1.2rem", lineHeight: "2", listStyle: "none", paddingLeft: 0}}>
                {newsData.items.map((item, index) => (
                    <li key={index}>✨ {item}</li>
                ))}
            </ul>
            <p style={{marginTop: "20px", fontStyle: "italic", background: "#e3f2fd", padding: "10px", borderRadius: "8px"}}>
                {newsData.subscribeText}
            </p>
        </div>
    );
}

export default News;