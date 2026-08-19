import{ useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();
  return (
    <div className="home-page">

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-label">
            CREDIBILITY • LEAD GENERATION • GROWTH
          </p>

          <h1>
            Turn Your <span>Credibility</span> Into Growth.
          </h1>

          <p className="hero-text">
            Outpro helps businesses build a powerful online presence,
            attract quality leads, and turn visitors into customers.
          </p>

          <div className="hero-buttons">
            <button className="secondary-btn" onClick={() => navigate("/register")}>Get Started</button>
            <button className="secondary-btn" onClick={() => navigate("/features")}>Learn More</button>
          </div>
        </div>
      </section>

      {/* Why Outpro */}
      <section className="home-about">
        <p className="section-label">WHY OUTPRO?</p>

        <h2>More Than Just a Website</h2>

        <p>
          Your digital presence should build trust and drive action.
          Outpro combines credibility, lead generation, and conversion
          strategies to help businesses grow.
        </p>
      </section>

      {/* Features */}
      <section className="home-features">
        <p className="section-label">WHAT OUTPRO OFFERS</p>

        <h2>Built for Business Growth</h2>

        <div className="feature-container">

          <div className="feature-card">
            <h3>Build Credibility</h3>
            <p>
              Create a professional online presence that builds trust
              with your audience.
            </p>
          </div>

          <div className="feature-card">
            <h3>Generate Leads</h3>
            <p>
              Attract potential customers and turn visitors into
              valuable leads.
            </p>
          </div>

          <div className="feature-card">
            <h3>Drive Growth</h3>
            <p>
              Convert attention and credibility into meaningful
              business opportunities.
            </p>
          </div>

        </div>
      </section>

  <section className="portfolio-section" id="portfolio">
    <h2>Our Portfolio</h2>
    <p className="section-subtitle">
    Explore some of the work we have created for our clients.
    </p>

    <div className="portfolio-container">

     <div className="portfolio-card">
       <div className="portfolio-image">
        <span>Website</span>
       </div>
       <div className="portfolio-content">
        <h3>Business Website</h3>
        <p>
          A modern and professional website designed to build
          credibility and generate leads.
        </p>
        <button>View Project</button>
      </div>
    </div>

    <div className="portfolio-card">
      <div className="portfolio-image">
        <span>Branding</span>
      </div>
      <div className="portfolio-content">
        <h3>Brand Identity</h3>
        <p>
          A complete digital branding solution designed to create
          a strong online presence.
        </p>
        <button>View Project</button>
      </div>
    </div>

    <div className="portfolio-card">
      <div className="portfolio-image">
        <span>Marketing</span>
      </div>
      <div className="portfolio-content">
        <h3>Digital Marketing</h3>
        <p>
          A digital marketing project focused on increasing reach,
          engagement and customer conversions.
        </p>
        <button>View Project</button>
      </div>
    </div>

    </div>
 </section>

    <section className="testimonials-section" id="testimonials">
   <h2>What Our Clients Say</h2>

   <p className="section-subtitle">
    Trusted by businesses looking to grow their digital presence.
   </p>

   <div className="testimonials-container">

    <div className="testimonial-card">
      <div className="stars">★★★★★</div>

      <p>
        "Outpro helped us create a professional online presence
        that made our brand look more trustworthy."
      </p>

      <h3>Rahul Sharma</h3>
      <span>Business Owner</span>
    </div>

    <div className="testimonial-card">
      <div className="stars">★★★★★</div>

      <p>
        "The website was clean, modern and easy for our customers
        to use. We are very happy with the result."
      </p>

      <h3>Priya Reddy</h3>
      <span>Startup Founder</span>
    </div>

    <div className="testimonial-card">
      <div className="stars">★★★★★</div>

       <p>
        "Outpro gave our business a stronger digital identity
        and helped us connect with more potential customers."
       </p>

       <h3>Arjun Kumar</h3>
       <span>Marketing Manager</span>
     </div>

    </div>
 </section>

    <section className="cta-section">
   <div className="cta-content">
    <h2>Ready to Grow Your Business?</h2>

    <p>
      Build a stronger digital presence and turn your visitors
      into potential customers with Outpro.
    </p>

    <div className="cta-buttons">
      <button className="cta-primary" onClick={() => navigate("/register")}>
       Get Started
      </button>   

      <button className="cta-secondary" onClick={() => navigate("/contact")}>
        Contact Us
      </button>
    </div>
   </div>
  </section>
</div>
  );
}

export default Home;