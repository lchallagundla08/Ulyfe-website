import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
// import Internships from "./pages/Internships";

export default function App() {
  return (
    <div className="appShell">
      <Navbar />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about-us" element={<About />} />

          <Route path="/contact" element={<Contact />} />

          {/* <Route path="/internships" element={<Internships />} /> */}
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
