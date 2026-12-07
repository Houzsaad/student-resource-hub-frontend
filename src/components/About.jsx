import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import "./About.css";

const links = [
  { label: "GitHub", href: "https://github.com/Houzsaad", Icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/huzaifa-sa-ad-7814a1377", Icon: FaLinkedin },
  { label: "Email", href: "mailto:houzsaad@gmail.com", Icon: MdEmail },
  { label: "X", href: "https://x.com/Houzsaad", Icon: FaXTwitter },
  { label: "Instagram", href: "https://instagram.com/dev_houzsaad", Icon: FaInstagram },
];

function About() {
  return (
    <div className="about-page">
      <div className="about-card">
        <h2>About the Developer</h2>
        <p className="about-name">Huzaifa Sa'ad</p>
        <p className="about-bio">
          Hey👋, I built Student Resource Hub to give students one organized place to
          find past questions and study materials. Feedback and ideas are welcome.
        </p>

        <div className="about-links">
          {links.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer">
              <Icon size={20} />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;