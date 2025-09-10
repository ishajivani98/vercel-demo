import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <section style={{  padding: "330px", textAlign: "center" }}>
      <h1>Hello, I'm Isha Jivani</h1>
      <p>I'm a Frontend Developer & React Enthusiast</p>
    </section>
  );
}

function About() {
  return (
    <section style={{ padding: "50px" }}>
      <h2>About Me</h2>
      <p>
        I enjoy building beautiful and functional websites using React and TypeScript.
      </p>
    </section>
  );
}

function Projects() {
  const projectList = [
    { name: "Portfolio Website", link: "#" },
    { name: "Todo App", link: "#" },
    { name: "E-commerce UI", link: "#" },
  ];

  return (
    <section style={{ padding: "50px" }}>
      <h2>Projects</h2>
      <ul>
        {projectList.map((proj, index) => (
          <li key={index}>
            <a href={proj.link} target="_blank">{proj.name}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section style={{ padding: "50px" }}>
      <h2>Contact Me</h2>
      <p>Email: isha@example.com</p>
    </section>
  );
}

function App() {
  return (
    <Router>
      <header style={{ background: "#333", padding: "10px", color: "white" }}>
        <nav style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
          <Link to="/" style={{ color: "white" }}>Home</Link>
          <Link to="/about" style={{ color: "white" }}>About</Link>
          <Link to="/projects" style={{ color: "white" }}>Projects</Link>
          <Link to="/contact" style={{ color: "white" }}>Contact</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer style={{ textAlign: "center", padding: "20px", background: "#f4f4f4" }}>
        &copy; 2025 Isha Jivani
      </footer>
    </Router>
  );
}

export default App;
