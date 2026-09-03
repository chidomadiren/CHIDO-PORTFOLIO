import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <h2>Chido</h2>

        <p>Building responsive and modern digital experiences with React.</p>

        <div className="social-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>

          <a href="mailto:madirensabuneti@gmail.com">
            <FaEnvelope />
          </a>
        </div>

        <p className="copyright">© {new Date().getFullYear()} Chido. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;