export default function App() {
  return (
    <div style={styles.page}>
      {/* Navbar */}
      <header style={styles.navbar}>
        <h2 style={styles.logo}>MyPortfolio</h2>
        <nav style={styles.navLinks}>
          <a href="#about" style={styles.link}>About</a>
          <a href="#skills" style={styles.link}>Skills</a>
          <a href="#projects" style={styles.link}>Projects</a>
          <a href="#contact" style={styles.link}>Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>
          Hi, I'm Moana Sofia Dulnuan 👋
        </h1>
        <p style={styles.heroText}>
          A student learning web development and building modern React projects.
        </p>

        <div style={styles.buttonGroup}>
          <a href="#projects" style={styles.primaryBtn}>View Projects</a>
          <a href="#contact" style={styles.secondaryBtn}>Contact Me</a>
        </div>
      </section>

      {/* About */}
      <section id="about" style={styles.section}>
        <h2>About Me</h2>
        <p>
          I am passionate about creating clean, responsive, and user-friendly web applications.
          I enjoy learning React, UI design, and modern web technologies.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" style={styles.section}>
        <h2>Skills</h2>
        <div style={styles.skillsGrid}>
          {["HTML", "CSS", "JavaScript", "React", "Git", "Responsive Design"].map((skill) => (
            <div key={skill} style={styles.skillCard}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" style={styles.section}>
        <h2>Projects</h2>

        <div style={styles.projectGrid}>

          <div style={styles.projectCard}>
            <img src="/images/project1.png" alt="Project 1" style={styles.projectImage} />
            <h3>Project 1</h3>
            <p>My first-ever portfolio website built using basic web development skills. 
              It introduces who I am, my interests, and hobbies, while showcasing my 
              ability to design a simple, clean, and functional webpage layout.</p>
            <button style={styles.projectBtn}>View</button>
          </div>

          <div style={styles.projectCard}>
            <img src="/images/project2.png" alt="Project 2" style={styles.projectImage} />
            <h3>Project 2</h3>
            <p>This was my first coding project where I created a Java program that evaluates 
              mathematical expressions. It includes operator checking, precedence handling, and 
              converting infix expressions to postfix, helping me understand core programming logic 
              and problem-solving.</p>
            <button style={styles.projectBtn}>View</button>
          </div>

          <div style={styles.projectCard}>
            <img src="/images/project3.png" alt="Project 3" style={styles.projectImage} />
            <h3>Project 3</h3>
            <p>This project implements a Binary Search Tree in Java, allowing users to input values 
              and build a tree structure. It involves concepts like nodes, recursion, and data 
              structures, making it the most challenging but also the most rewarding project I’ve completed</p>
            <button style={styles.projectBtn}>View</button>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={styles.section}>
        <h2>Contact</h2>
        <p>Email: dulnuanmoanasofia@gmail.com</p>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© 2026 Moana Sofia Dulnuan. All rights reserved.</p>
      </footer>
    </div>
  );
}

/* Styles */
const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(to right, #0f0f0f, #1a1a2e)",
    color: "white",
    minHeight: "100vh",
    scrollBehavior: "smooth", // ✅ FIX: smooth scrolling
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 40px",
    position: "sticky",
    top: 0,
    background: "rgba(0,0,0,0.6)",
    backdropFilter: "blur(10px)",
  },

  logo: {
    margin: 0,
  },

  navLinks: {
    display: "flex",
    gap: "20px",
  },

  link: {
    color: "white",
    textDecoration: "none",
  },

  hero: {
    textAlign: "center",
    padding: "100px 20px",
  },

  heroTitle: {
    fontSize: "48px",
    marginBottom: "10px",
  },

  heroText: {
    color: "#ccc",
    maxWidth: "600px",
    margin: "0 auto",
  },

  buttonGroup: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    gap: "15px",
  },

  primaryBtn: {
    padding: "10px 20px",
    background: "#6c5ce7",
    color: "white",
    textDecoration: "none",
    borderRadius: "8px",
  },

  secondaryBtn: {
    padding: "10px 20px",
    border: "1px solid white",
    color: "white",
    textDecoration: "none",
    borderRadius: "8px",
  },

  section: {
    padding: "60px 40px",
    maxWidth: "900px",
    margin: "0 auto",
  },

  skillsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
    gap: "10px",
    marginTop: "20px",
  },

  skillCard: {
    padding: "10px",
    background: "#222",
    textAlign: "center",
    borderRadius: "8px",
  },

  projectGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },

  projectCard: {
    background: "#222",
    padding: "20px",
    borderRadius: "10px",
  },

  projectImage: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "10px",
  },

  projectBtn: {
    marginTop: "10px",
    padding: "8px 12px",
    background: "#6c5ce7",
    border: "none",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
  },

  footer: {
    textAlign: "center",
    padding: "20px",
    marginTop: "40px",
    borderTop: "1px solid #333",
  },
};