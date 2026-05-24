import React from 'react';

function Section({ currentPage, onPageChange }) {
    const menuItems = [
        { id: "news", title: "📰 Новости" },
        { id: "about", title: "📖 О магазине" },
        { id: "contact", title: "✉️ Обратная связь" },
        { id: "products", title: "📚 Каталог книг" }
    ];

    return (
        <aside className="section">
            <nav className="nav-menu">
                {menuItems.map(item => (
                    <a
                        key={item.id}
                        href="#"
                        data-page={item.id}
                        className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                        onClick={(e) => {
                            e.preventDefault();
                            onPageChange(item.id);
                        }}
                    >
                        {item.title}
                    </a>
                ))}
            </nav>
            <div className="banner">
                <p>🔥 Акция!</p>
                <span>Скидка 20% на фэнтези</span>
            </div>
        </aside>
    );
}

export default Section;