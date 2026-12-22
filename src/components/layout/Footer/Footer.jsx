import { Link } from "react-router";
import Logo from "@/components/ui/Logo/Logo";
import { navLinks } from "@/data/navLinks";
import SocialIcon from "@/components/ui/SocialIcon/SocialIcon";
import TypewriterText from "@/components/ui/TypewriterText/TypewriterText";
import { socials } from "@/data/socials";
import { useLocation } from "react-router";
import "./Footer.css";

const services = [
  "Infographics & Multimedia",
  "Website Building",
  "Web Apps",
  "Mobile Apps",
  "Website Maintenance",
  "Cloud Deployment",
];

export default function Footer() {
  const { pathname } = useLocation();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__about">
          <Logo light />
          <p className="footer__tagline">
            <TypewriterText key={pathname} text="Where bold ideas meet smart tech." />
          </p>

          <ul className="footer__socials" aria-label="Social media">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  className="footer__social"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Aenex Tech on ${s.label} (opens in a new tab)`}
                >
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer__heading">Explore</h3>
          <ul className="footer__list">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer__heading">Services</h3>
          <ul className="footer__list">
            {services.map((s) => (
              <li key={s}>
                <Link to="/services">{s}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <small>
          © {new Date().getFullYear()} Aenex Tech. All rights reserved.
        </small>
      </div>
    </footer>
  );
}
