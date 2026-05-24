import React, { useState } from 'react';
import Header from './comps/header';
import Footer from './comps/footer';
import Section from './comps/section';
import Aside from './comps/aside';
import Article from './comps/article';
import './styles.css';

function App() {
    const [currentPage, setCurrentPage] = useState("news");
    const [selectedGenre, setSelectedGenre] = useState(null);

    const handleGenreSelect = (genre) => {
        setSelectedGenre(genre);
        setCurrentPage("products");
    };

    return (
        <div id="app">
            <Header />
            <main className="main">
                <Section currentPage={currentPage} onPageChange={setCurrentPage} />
                <Article currentPage={currentPage} selectedGenre={selectedGenre} />
                <Aside onGenreSelect={handleGenreSelect} />
            </main>
            <Footer />
        </div>
    );
}

export default App
