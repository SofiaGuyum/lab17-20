import React from 'react';
import News from '../pages/news';
import About from '../pages/about';
import Contact from '../pages/contact';
import Products from '../pages/products';

function Article({ currentPage, selectedGenre }) {
    const renderPage = () => {
        switch(currentPage) {
            case "news":
                return <News />;
            case "about":
                return <About />;
            case "contact":
                return <Contact />;
            case "products":
                return <Products selectedGenre={selectedGenre} />;
            default:
                return <News />;
        }
    };

    return (
        <article className="article">
            {renderPage()}
        </article>
    );
}

export default Article;