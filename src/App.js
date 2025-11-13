import React from 'react';
import './index.css';

const projects = [
  { title: 'First Project', desc: 'DonMori Foods Website' },
  { title: 'Second Project', desc: 'OnlineGroceryStore' },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="name">Palller</div>
      <div className="role">3BSCS</div>

      <div className="section">
        <h3>About</h3>
        <div className="muted">
          Im a third year cs student at pamantasan ng lungsod ng cabuyao 
        </div>
      </div>

      <div className="section">
        <h3>Skills</h3>
        <div className="skill"><span>React</span><span> Beginner</span></div>
        <div className="skill"><span>JavaScript</span><span> Beginner</span></div>
        <div className="skill"><span>CSS</span><span> Beginner</span></div>
      </div>

      <div className="section">
        <h3>Contact</h3>
        <div className="contact-row">
          <div className="contact-item">nicolopaller11@gmail.com</div>
          <div className="contact-item">09101839513</div>
        </div>
      </div>
    </aside>
  );
}

function Main() {
  return (
    <main>
      <div className="content">
        <div className="header">
          <div>
            <h1>Welcome! Im Nicolo Mouri Paller</h1>
            <p className="muted">3rd Year Student</p>
          </div>
        </div>

        <section className="section">
          <h3>Projects</h3>
          <div className="projects-grid">
            {projects.map((p, i) => (
              <article key={i} className="card">
                <h4>{p.title}</h4>
                <p className="muted">{p.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h3>Skills</h3>
          <div className="skills-grid">
            <div className="card">React</div>
            <div className="card">JavaScript</div>
            <div className="card">CSS</div>
          </div>
        </section>

        <section className="section">
          <h3>Contact Me</h3>
          <p className="muted">
            Interested in working together? Email <strong>nicolomouri11@gmail.com</strong> or call{' '}
            <strong>09101839513</strong>.
          </p>
        </section>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <div className="container">
      <Sidebar />
      <Main />
    </div>
  );
}
