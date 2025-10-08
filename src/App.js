import logo from './logo.svg';
import './App.css';

function App() {
  return (

  <div className="App">
    <div style={{ backgroundColor: '#333', padding: '10px 0', width: '100%' }}>
      <nav style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', justifyContent: 'space-around' }}>
        <a href="#about" style={{ color: '#fff', textDecoration: 'none' }}>About</a>
        <a href="#projects" style={{ color: '#fff', textDecoration: 'none' }}>Projects</a>
        <a href="#skills" style={{ color: '#fff', textDecoration: 'none' }}>Skills</a>
        <a href="#contact" style={{ color: '#fff', textDecoration: 'none' }}>Contact</a>
      </nav>
    </div>
    <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#f0f0f0', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }} id="about">
      <h1 style={{ fontSize: '3rem', color: '#333' }}>Hruthik Kiran Gopu</h1>
      <p style={{ fontSize: '1.5rem', color: '#666' }}>Full-Stack Developer in Cincinnati, OH</p>
      <p>Building my portfolio... Check back soon!</p>
      <p style={{ maxWidth: '600px', color: '#444', marginTop: '20px' }}>
        Full Stack Engineer with 3+ years of experience delivering cloud-native applications and scalable microservices using React, Node.js, and AWS. Excited to contribute to innovative web solutions.
      </p>
      <div id="projects" style={{ marginTop: '30px' }}>
        <div style={{ padding: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', maxWidth: '400px', margin: '20px auto' }}>
          <h2 style={{ fontSize: '1.8rem', color: '#444' }}>Hours Tracker</h2>
          <p style={{ color: '#777' }}>A timesheet logging system built with React.js and Node.js, deployed on Hostinger for efficient work hour tracking.</p>
          <a href="https://github.com/yourusername/hours-tracker" style={{ color: '#1e90ff', textDecoration: 'none' }}>View Project</a>
        </div>
        <div style={{ padding: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', maxWidth: '400px', margin: '20px auto' }}>
          <h2 style={{ fontSize: '1.8rem', color: '#444' }}>Media Recommendation System</h2>
          <p style={{ color: '#777' }}>A Python-based system using ML and NLP for personalized content recommendations, with React.js dashboards for visualization.</p>
          <a href="https://github.com/yourusername/media-recommendation-system" style={{ color: '#1e90ff', textDecoration: 'none' }}>View Project</a>
        </div>

      </div>
      <div id="skills" style={{ marginTop: '50px', textAlign: 'left', maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', color: '#333', textAlign: 'center' }}>Skills</h2>
        <ul style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
          <li>Languages: Java, Python, C, C#, JavaScript (ES6+), TypeScript</li>
          <li>Frameworks & Libraries: Spring Boot, Spring MVC, ReactJS, Redux, Node.js</li>
          <li>Databases: MySQL, MongoDB, PL/SQL</li>
          <li>DevOps & Tools: AWS (EC2, S3, Lambda), Azure, Git, Maven</li>
          <li>Containers & Orchestration: Docker, Kubernetes</li>
          <li>Automation Testing: Selenium, Cypress, Playwright (basic exposure)</li>
          <li>Operating Systems: Linux/Unix environments</li>
          <li>Deployment Tools: Jenkins, Travis CI</li>
          <li>Agile Tools: Jira, Confluence, Trello</li>
          <li>Open-Source Contributions: GitHub projects in React, Node.js, Python</li>
          <li>Others: HTML, CSS, JavaScript, Responsive Design, Agile/Scrum, CI/CD, Code Reviews, Complexity Analysis</li>
        </ul>
      </div>
      <div id="contact" style={{ marginTop: '50px', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', color: '#333' }}>Contact</h2>
        <p style={{ color: '#666' }}>
          Email: <a href="mailto:gopuhruthik@gmail.com" style={{ color: '#1e90ff', textDecoration: 'none' }}>gopuhruthik@gmail.com</a><br />
          LinkedIn: <a href="https://www.linkedin.com/in/hruthik-gopu-935752199" style={{ color: '#1e90ff', textDecoration: 'none' }}>in/hruthik-gopu-935752199</a>
        </p>
      </div>
      <div style={{ marginTop: '20px' }}>
        <a href="/Hruthik_SDE.docx" download style={{ padding: '10px 20px', backgroundColor: '#1e90ff', color: '#fff', textDecoration: 'none', borderRadius: '5px' }}>
          Download Resume
        </a>
      </div>
      <div style={{ marginTop: '50px', padding: '20px', backgroundColor: '#333', color: '#fff', width: '100%', textAlign: 'center' }}>
        <p>&copy; 2025 Hruthik Kiran Gopu</p>
      </div>
    </div>
  </div>
  );
}

export default App;
