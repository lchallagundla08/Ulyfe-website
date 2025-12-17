export default function Contact() {
  //edit the links
  const links = {
    instagram: "https://www.instagram.com/ulyfe.hq/",
    tiktok: "https://tiktok.com/@HANDLE",
    linkedin: "https://linkedin.com/company/COMPANY",
    email: "hello@startup.com",
  };

  return (
    <section className="page">
      <div className="card">
        <h1 className="title">Contact</h1>
        <p className="lead">
          Want to partner, invest, or join the team? Reach out.
        </p>

        <div className="contactGrid">
          <a className="contactItem" href={links.instagram} target="_blank" rel="noreferrer">
            📸 Instagram
            <span className="muted small">{links.instagram}</span>
          </a>

          <a className="contactItem" href={links.tiktok} target="_blank" rel="noreferrer">
            🎵 TikTok
            <span className="muted small">{links.tiktok}</span>
          </a>

          <a className="contactItem" href={links.linkedin} target="_blank" rel="noreferrer">
            💼 LinkedIn
            <span className="muted small">{links.linkedin}</span>
          </a>

          <a className="contactItem" href={`mailto:${links.email}`}>
            ✉️ Email
            <span className="muted small">{links.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
