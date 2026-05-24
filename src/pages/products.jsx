import React, { useState, useEffect } from 'react';
import { productsData } from '../data/productsData';

function Products({ selectedGenre }) {
    const [genre, setGenre] = useState("все");

    useEffect(() => {
        if (selectedGenre) {
            setGenre(selectedGenre);
        }
    }, [selectedGenre]);

    if (!productsData) {
        return <div>Ошибка загрузки данных</div>;
    }

    const filteredBooks = genre === "все"
        ? productsData.books
        : productsData.books.filter(book => book.genres.includes(genre));

    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = 'data:application/octet-stream;charset=utf-8,' + encodeURIComponent(productsData.downloadFileContent);
        link.download = 'price_list.txt';
        link.click();
    };

    const handleOrder = (bookName) => {
        alert(`Книга "${bookName}" добавлена в корзину!\nДождитесь звонка оператора для подтверждения заказа.`);
    };

    return (
        <div className="content-card">
            <h1>{productsData.title}</h1>

            {genre !== "все" && (
                <div className="filter-indicator">
                    <span className="filter-badge">
                        Жанр: {genre}
                        <button className="filter-clear" onClick={() => setGenre("все")}>
                        </button>
                    </span>
                </div>
            )}

            {filteredBooks.length === 0 ? (
                <p>Книги в жанре «{genre}» пока не добавлены</p>
            ) : (
                <div className="book-grid">
                    {filteredBooks.map(book => (
                        <div key={book.id} className="book-card">
                            <h3>{book.name}</h3>
                            <p><strong>{book.author}</strong></p>
                            <img src={book.image} alt={book.name} />
                            <p className="price"> {book.price}</p>
                            <button className="order-btn" onClick={() => handleOrder(book.name)}>
                                Заказать
                            </button>
                        </div>
                    ))}
                </div>
            )}
            <button className="download-btn" onClick={handleDownload}>
                {productsData.downloadBtnText}
            </button>
        </div>
    );
}

export default Products;