import FooterSection from '../Components/footer';
import NavBar from '../Components/nav-bar';
import '../pages/contact.css'

function Contact() {
  return (
    <>
      <NavBar />
      
      <div className="contact-page">
      <section className="contact-form-section">
        <h2>Contact Us</h2>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>
<FooterSection/>
      
    </div>
    
    </>
  );
}

export default Contact;
