import NavBar from '../Components/nav-bar';
import  '../pages/home.css'
import carImage from '../assets/car.jpg'

function Home() {
  return (
    <>
      <NavBar />
      <div className="home-container" style={{ backgroundImage: `url(${carImage})` }}>
      <div className="hero-content">
        <p className="subheading">SPORT TURISMO</p>
        <h1 className="car-title">Taycan Turbo S</h1>
        <p className="price">From $187,400*</p>
      </div>

      <div className="car-stats">
        <div>
          <h2>357 KM</h2>
          <p>Driving Range</p>
        </div>
        <div>
          <h2>750 hp</h2>
          <p>Overboost Power</p>
        </div>
        <div>
          <h2>2.6 s</h2>
          <p>0 - 100 km/h</p>
        </div>
      </div>
    </div>
      
    </>
  );
}

export default Home;
