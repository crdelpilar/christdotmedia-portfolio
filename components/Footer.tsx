import Link from "next/link";
import Wordmark from "./Wordmark";

interface FooterProps {
  categories: { label: string; href: string }[];
  instagram: string;
  linkedin: string;
  email: string;
}

export default function Footer({ categories, instagram, linkedin, email }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="fi">
        <div className="fb">
          <Wordmark />
        </div>
        <div className="fc">
          <div>
            <h4>Christian Del Pilar</h4>
            <p>Based in Florida, USA</p>
          </div>
          <div>
            <h4>Pages</h4>
            {categories.map((c) => (
              <Link key={c.href} href={c.href}>
                {c.label}
              </Link>
            ))}
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <h4>Elsewhere</h4>
            {instagram && (
              <a href={instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            )}
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            )}
            {email && <a href={`mailto:${email}`}>{email}</a>}
          </div>
        </div>
        {/* The copyright line doubles as the hidden link to the admin panel */}
        <Link href="/admin" className="fbot" style={{ display: "block" }}>
          © {year} Christian Del Pilar
        </Link>
      </div>
    </footer>
  );
}
