import NavBar from '../Components/nav-bar';
import '../pages/about.css'
import Sectionimg from '../assets/aboutsec-img.jpg'
import car from '../assets/sport-car.png'
import spare from '../assets/spare-parts.png'
import warranty from '../assets/ribbon.png'
import service from '../assets/mechanic.png'
import FooterSection from '../Components/footer';

function About() {
  return (
    <>
      <NavBar />
      <section className="about-hero">
  <h1>About Us</h1>
</section>

      <section class="about-section">
  <div class="about-content">
    <div class="about-text">
      <h5>📌 WHO WE ARE</h5>
      <h1>Delivering car service with excellence</h1>
      <p>
        At SpeedAuto Garage, we believe in transparent and reliable car care.
        Our certified technicians handle every car with the highest standards
        of precision and honesty.
      </p>
      <p>
        We specialize in all vehicle types – whether you drive a compact hatchback or a premium SUV.
        <strong>Customer satisfaction</strong> is our fuel.
      </p>
    </div>
    <div class="about-image">
      <img src={Sectionimg} alt="Car repair image" />
    </div>
  </div>
</section>

<section class="stats-section">
  <div class="stats">
    <div class="stat-box">
      <h1>20+</h1>
      <p>YEARS EXPERIENCE</p>
    </div>
    <div class="stat-box">
      <h1>150+</h1>
      <p>WORKSHOPS</p>
    </div>
    <div class="stat-box">
      <h1>90k+</h1>
      <p>HAPPY CUSTOMERS</p>
    </div>
  </div>
</section>
<section className="why-us-section">
  <div className="why-us-header">
    <h5>📌 WHY US</h5>
    <h1>Benefits of SpeedAuto Services</h1>
    <button className="see-all-btn">See All Services →</button>
  </div>

  <div className="benefit-cards">
    <div className="benefit-card">
      <img src={car} alt="Pricing" />
      <h3>Economical Pricing</h3>
      <p>Save up to 45% on car servicing and repairs with our cost-effective plans.</p>
    </div>
    <div className="benefit-card">
      <img src={spare} alt="Spare Parts" />
      <h3>Genuine Spare Parts</h3>
      <p>We use 100% genuine OEM/OES-approved spare parts in all services.</p>
    </div>
    <div className="benefit-card">
      <img src={warranty} alt="Warranty" />
      <h3>Full Warranty</h3>
      <p>Warranty assured on all repairs and spare parts used in the service.</p>
    </div>
    <div className="benefit-card">
      <img src={service} alt="Professionals" />
      <h3>Professional Service</h3>
      <p>Trained and experienced staff providing expert solutions to all car issues.</p>
    </div>
  </div>
  <FooterSection/>
</section>


    </>
  );
}

export default About;
