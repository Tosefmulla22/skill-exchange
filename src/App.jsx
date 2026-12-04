 import React from "react";
import "./App.css";

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2>Skill<span>Exchange</span></h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button className="login-btn">Login</button>
      </nav>

      {/* Home */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>Learn Skills.<br />Share Knowledge.</h1>

          <p>
            Exchange your skills with other students.
            Learn something new and grow together.
          </p>

          <button>Get Started</button>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <h1>About Our Platform</h1>

        <p>
          Skill Student Exchange Platform is a learning
          platform where students can teach their skills
          and learn new skills from other students.
        </p>
      </section>

      {/* Skills */}
      <section className="skills" id="skills">
        <h1>Popular Skills</h1>

        <div className="skill-box">

          <div className="card">
            <h2>💻 Web Development</h2>
            <p>Learn HTML, CSS, JavaScript and React.</p>
            <button>Explore</button>
          </div>

          <div className="card">
            <h2>🐍 Python</h2>
            <p>Learn Python programming language.</p>
            <button>Explore</button>
          </div>

          <div className="card">
            <h2>🎨 Graphic Design</h2>
            <p>Learn creative graphic designing.</p>
            <button>Explore</button>
          </div>

          <div className="card">
            <h2>📱 Digital Marketing</h2>
            <p>Learn digital marketing skills.</p>
            <button>Explore</button>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section className="contact" id="contact">
        <h1>Contact Us</h1>

        <form>
          <input type="text" placeholder="Enter Your Name" required />
          <input type="email" placeholder="Enter Your Email" required />
          <textarea placeholder="Enter Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer>
        <h2>Skill Exchange Platform</h2>
        <p>© 2026 All Rights Reserved.</p>
      </footer>

    </div>
  );
}
export default App
  
