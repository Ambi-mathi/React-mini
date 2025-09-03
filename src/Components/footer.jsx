import { Link } from 'react-router-dom';

function FooterSection(){
    return(
        <>
        <footer className="contact-footer">
        <div className="footer-container">
          <div className="footer-section">
            <h4>Address</h4>
            <p>123 Car Street,<br />Auto City, 543210<br />India</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>

            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <p>Phone: +91 98765 43210</p>
            <p>Email: info@carweb.com</p>
          </div>
        </div>
      </footer>
        </>
    )
}

export default FooterSection;