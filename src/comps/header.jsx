import React from 'react';
import logoImg from '../media/pics/logo.png';

function Header() {
    return (
        <header className="header">
            <div className="logo">
                <img
                    src={logoImg}
                    alt="LitWorld Logo"
                    style={{ height: "40px", width: "auto" }}
                />
                <span>LitWorld</span>
            </div>
        </header>
    );
}

export default Header;