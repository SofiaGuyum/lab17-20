import React from 'react';
import {productsData} from '../data/productsData';
import {bannerData} from '../data/bannerData';

function Aside ({ onGenreSelect }) {
    const tags = ["все", "фэнтези", "детектив", "классика", "роман", "мистика", "антиутопия", "приключения", "поэзия", "драма"];

    const featuredBook = productsData.books.find(book => book.id === bannerData.featuredBookId);
    const handleTagClick = (tag) => {
        onGenreSelect(tag);
    };

    return (
        <aside className="aside">
            <div className="tag-cloud">
                <h4>Теги</h4>
                <div className="tags">
                    {tags.map(tag => (
                        <span key={tag} className="tag" onClick={() => handleTagClick(tag)}>
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
            <div className="banner">
                <h4>Лучшая книга месяца</h4>
                 {featuredBook ? (
                     <div className="book-card" style={{ marginTop: "10px" }}>
                         <h3>{featuredBook.name}</h3>
                          <p><strong>{featuredBook.author}</strong></p>
                          <img src={featuredBook.image} alt={featuredBook.name} />
                          <p className="price">{featuredBook.price}</p>
                     </div>
                 ):(<p>Книга не выбрана</p>)}
            </div>
        </aside>
    );
}

export default Aside;