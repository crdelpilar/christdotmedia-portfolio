interface ContactSectionProps {
  text: string;
  instagram: string;
  linkedin: string;
  email: string;
}

export default function ContactSection({
  text,
  instagram,
  linkedin,
  email,
}: ContactSectionProps) {
  return (
    <section className="contact" id="contact">
      <div className="in">
        <h2 className="ctit">
          Get in touch<span className="gt">.</span>
        </h2>
        {text && <p className="cnt">{text}</p>}
        <div className="btns">
          {instagram && (
            <a className="btn solid" href={instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          )}
          {linkedin && (
            <a className="btn line" href={linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
          {email && (
            <a className="btn line" href={`mailto:${email}`}>
              Email
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
