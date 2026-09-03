import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

  const certificates = [
    {
      title: "Software Engineering Certificate",
      category: "Bootcamp",
      image: "/sw.png",
      description: "Completed core software engineering curriculum.",
    },
    {
      title: "Python Certificate",
      category: "Course",
      image: "/python.png",
      description: "Completed Python programming and scripting coursework.",
    },
  ];

function Home() {
  const titles = [
    "Software Developer",
    "React Developer",
    "Frontend Developer",
    "Problem Solver",
    "Software Engineer",
  ];

  const [currentTitle, setCurrentTitle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitle((prev) => (prev + 1) % titles.length);
    }, 2200);

    return () => clearInterval(interval);
  }, [titles.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCertificate((prev) => (prev + 1) % certificates.length);
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="hero-section">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow">Hello, I&apos;m</p>
            <h1>
              Chido
            </h1>

            <div className="title-rotator">
            
              <span className="title-text">{titles[currentTitle]}</span>
            </div>

            <p className="lead">
              I am a passionate software engineer focused on creating modern,
              responsive, and user-friendly digital experiences that solve real
              problems and leave a strong first impression.
            </p>

                    <div className="cta-row">
                      <Link to="/projects" className="primary-btn">
                        View My Projects
                      </Link>

              <Link to="/contact" className="secondary-btn">
                Contact Me
              </Link>

              <a href="/chido S.pdf" download className="cv-btn">
                Download CV
              </a>
            </div>

            <div className="availability" aria-hidden>
              🟢 Available for internships & junior developer opportunities
            </div>

          </div>

          <div className="hero-visual">
            <div className="profile-card">
              <div className="profile-placeholder">{"</>"}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="certificates-section">
        <div className="section-heading">
          <p>Certificates</p>
          <h2>Achievements that reflect my journey</h2>
        </div>

        <div className="certificate-showcase">
          <div className="certificate-window">
            <div className="certificate-slider">
              {[...certificates, ...certificates].map((certificate, idx) => (
                <article key={`${certificate.title}-${idx}`} className="certificate-card">
                  <div className="certificate-image-wrap">
                    <img src={certificate.image} alt={certificate.title} />
                  </div>
                  <div className="certificate-info">
                    <span>{certificate.category}</span>
                    <h3>{certificate.title}</h3>
                    <p>{certificate.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
