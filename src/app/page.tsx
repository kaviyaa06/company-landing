export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Build the Future with NovaTech</h1>
        <p>
          We help startups and enterprises design, develop, and scale modern
          digital solutions.
        </p>
        <a href="/services" className="btn">Our Services</a>
      </section>

      <section className="section container">
        <h2>Why Choose Us?</h2>
        <div className="cards">
          <div className="card">
            <h3>Innovative</h3>
            <p>We use modern technology to build future-ready products.</p>
          </div>
          <div className="card">
            <h3>Reliable</h3>
            <p>Trusted by clients across industries worldwide.</p>
          </div>
          <div className="card">
            <h3>Scalable</h3>
            <p>Solutions that grow with your business.</p>
          </div>
        </div>
      </section>
    </>
  );
}
