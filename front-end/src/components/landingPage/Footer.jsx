import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

function Footer() {
  return (
    <footer className="w-full bg-slate-800 text-gray-400 px-6 py-8 mt-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">
        {/* Logo */}
        <h2 className="text-white text-xl font-bold">
          <span className="text-green-500">I</span> Message
        </h2>

        {/* Copyright */}
        <p className="text-sm text-center">
          © {new Date().getFullYear()} I Message. All rights reserved.
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/MOSTAFA-GOHR"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:text-white transition-colors"
          >
            <FontAwesomeIcon icon={faGithub} className="text-xl" />
          </a>

          <a
            href="https://www.linkedin.com/in/mostafa-gohr"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-white transition-colors"
          >
            <FontAwesomeIcon icon={faLinkedin} className="text-xl" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
