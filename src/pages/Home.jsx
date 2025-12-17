import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section id="top" className="page">
      <div className="hero card">
        <h1 className="title">
        <span className="accentText">Ulyfe.</span> Never Miss a Moment.
        </h1>

        <p className="lead">
          A campus map for students and orgs. Drop events, grow reach, get seen.
        </p>

        <div className="homeShortRow">
          {/* <Link className="internBtn" to="/internships">
            View Internships
          </Link> */}
          <Link className="teamBtn" to="/about-us">
            Meet the Team
          </Link>
        </div>
      </div>

      <div className="grid2">
        <div className="card">
          <h2 className="h2">Our Mission</h2>
          <p className="muted">
            We make it easier for college students to create unforgettable memories, while helping businesses fill rooms, build buzz, and grow fast.
          </p>
        </div>

        <div className="card">
          <h2 className="h2">What We Value</h2>
          <ul className="list">
            <li>Experiences That Matter.</li>
            <li>Community fuels growth.</li>
            <li>Students win, businesses grow.</li>
            <li>Access beats exclusivity.</li>
            <li>Built to scale.</li>
          </ul>

        </div>

      </div>
    </section>
  );
}
