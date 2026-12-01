import "./About.css";

const links = [
  { label: "GitHub", href: "https://github.com/Houzsaad" },
  { label: "LinkedIn", href: "https://linkedin.com/in/huzaifa-sa-ad-7814a1377" },
  { label: "Email", href: "mailto:houzsaad@gmail.com" },
  { label: "X", href: "https://x.com/Houzsaad" },
  { label: "Instagram", href: "https://instagram.com/dev_houzsaad" },
];

function About() {
  return (
    <div className="about-page">
      <div className="about-card">
        <h2>About the Developer</h2>
        <p className="about-name">Huzaifa Sa'ad</p>
        <p className="about-bio">
          I built Student Resource Hub to give students one organized place to
          find past questions and study materials. Feedback and ideas are welcome.
        </p>

        <div className="about-links">
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;