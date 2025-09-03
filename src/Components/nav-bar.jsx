import { Link } from 'react-router-dom';

import image from '../assets/logo.png'
import { useState } from 'react';


function NavBar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
    return (
        <div className="nav-bar">
            <nav>
                <img src={image} alt="image" />
                <div className="menu-toggle" onClick={toggleMenu}>
          ☰
        </div>
                        <ul id="nav-links" className={isMenuOpen ? 'show' : ''}>
<li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        

                </ul>
                <button>Click Here!</button>
                
            </nav>
        </div>
    )
}

export default NavBar;