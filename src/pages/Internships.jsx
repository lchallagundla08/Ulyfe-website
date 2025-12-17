import { useMemo, useState } from "react";

const opportunities = [
  // {
  //   id: "swe-intern",
  //   title: "Software Engineering Intern",
  //   location: "Remote / Hybrid",
  //   summary: "Work on product features, bug fixes, and performance improvements.",
  // },
  // {
  //   id: "data-intern",
  //   title: "Data / Analytics Intern",
  //   location: "Remote",
  //   summary: "Help us measure what matters and turn data into product decisions.",
  // },
  // {
  //   id: "marketing-intern",
  //   title: "Marketing Intern",
  //   location: "Chicago / Remote",
  //   summary: "Content, community, and growth experiments with real ownership.",
  // },
];

export default function Internships() {
  const roleOptions = useMemo(() => opportunities.map((o) => ({ id: o.id, title: o.title })), []);

  const [form, setForm] = useState({
    name: "",
    email: "",
    school: "",
    roleId: roleOptions[0]?.id ?? "",
    resumeLink: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();

    // This is where we need to send to a backend / google forms?/ Formspree / Netlify Forms, etc.
    console.log("Internship application:", form);

    setSubmitted(true);
  }

  return (
    <section className="page">
      <div className="card">
        <h1 className="title">Internship Opportunities</h1>
        <p className="lead">
          We’re looking for interns who work hard, learn fast, and stay committed.
        </p>

        <div className="oppsGrid">
          {opportunities.map((o) => (
            <div key={o.id} className="miniCard">
              <div className="oppTitle">{o.title}</div>
              <div className="muted small">{o.location}</div>
              <p className="muted" style={{ marginTop: 10 }}>{o.summary}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2 className="h2">Apply</h2>
        <p className="muted">
          Submit your info here. (Right now it logs to the console, easy to hook to a backend later.)
        </p>

        {submitted ? (
          <div className="success">
            ✅ Application submitted! We’ll get back to you soon.
          </div>
        ) : (
          <form className="form" onSubmit={onSubmit}>
            <div className="formRow">
              <div className="field">
                <label>Full Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="field">
                <label>Email</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="you@email.com"
                  required
                />
              </div>
            </div>

            <div className="formRow">
              <div className="field">
                <label>School</label>
                <input
                  name="school"
                  value={form.school}
                  onChange={onChange}
                  placeholder="University / Program"
                />
              </div>

              <div className="field">
                <label>Role</label>
                <select name="roleId" value={form.roleId} onChange={onChange} required>
                  {roleOptions.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label>Resume Link (Google Drive, Dropbox, etc.)</label>
              <input
                name="resumeLink"
                value={form.resumeLink}
                onChange={onChange}
                placeholder="https://..."
              />
            </div>

            <div className="field">
              <label>Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                placeholder="Tell us why you're interested…"
                rows={5}
              />
            </div>

            <button className="primaryBtn" type="submit">
              Submit Application
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
