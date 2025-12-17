import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navWrap">
      <div className="navInner">
        
        <NavLink to="/" className="brand">
          Ulyfe<span className="brandDot">.</span>
        </NavLink>
        
        <nav className="navLinks">
          
          <NavLink 
            to="/" className={({ isActive }) => (isActive ? "active" : "")}>
            Home
          </NavLink>

          <NavLink
            to="/about-us"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            About Us
          </NavLink>

          {/* <NavLink
            to="/internships"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Internships
          </NavLink> */}

          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Contact
          </NavLink>
          
        </nav>
      </div>
    </header>
  );
}
