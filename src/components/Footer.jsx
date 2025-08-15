import React from 'react';
import './Footer.css';

//footer section
function Footer() {
    return (
        <footer className="siteFooter">
            <p>&copy; {new Date().getFullYear()} Parjad Minooei. All Rights Reserved.</p>
        </footer>
    );
}

export default Footer;