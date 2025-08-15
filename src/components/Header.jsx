import React from 'react';
import './Header.css';


//header section
function Header() {
    return (
        <header className="siteHeader">
            <div className="headerContainer">
                
                <div className="logo">Parjad Minooei</div>
                <nav className="mainNav">
                    <ul>
                        <li> <a href="#projects">Projects</a></li>
                        <li> <a href="#skills">Skills</a></li>
                        <li> <a href="#contact">Contact</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Header;