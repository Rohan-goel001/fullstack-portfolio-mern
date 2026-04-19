import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/resume")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  if (!data) return <h2>Loading...</h2>;

  return (
    <div className="app">

      <div className="container">

        {/* LEFT SIDEBAR */}
        <div className="sidebar">
         <div className="profile">
  <img src="/profile.jpg" alt="profile" />
  <h1 className="gradient-text">{data.name}</h1>
  <h3>{data.title}</h3>
</div>

<p>{data.about}</p>

          <h2>Contact</h2>
          <p>{data.contact?.email}</p>
          <p>{data.contact?.location}</p>
          <p>{data.contact?.phone}</p>

          <h2>Skills</h2>
          <div className="skills">
            {data?.skills?.map((skill, i) => (
              <span key={i}>{skill}</span>
            ))}
          </div>

          <h2>Links</h2>
          <a href={data.links?.github}>GitHub</a>
          <a href={data.links?.linkedin}>LinkedIn</a>
        </div>

        {/* MAIN CONTENT */}
        <div className="main">

          <section>
            <h2>Education</h2>
            {data?.education?.map((edu, i) => (
              <div key={i} className="card">
                <h3>{edu.degree}</h3>
                <p>{edu.college}</p>
                <span>{edu.year}</span>
              </div>
            ))}
          </section>

          <section>
            <h2>Experience</h2>
            {data?.experience?.map((exp, i) => (
              <div key={i} className="card">
                <h3>{exp.role}</h3>
                <p>{exp.company}</p>
                <span>{exp.duration}</span>
                <p>{exp.details}</p>
              </div>
            ))}
          </section>

          <section>
            <h2>Projects</h2>
            {data?.projects?.map((proj, i) => (
              <div key={i} className="card">
                <h3>{proj.name}</h3>
                <p>{proj.description}</p>
                <a href={proj.link}>View Project</a>
              </div>
            ))}
          </section>

          <section>
            <h2>Certificates</h2>
            {data?.certificates?.map((c, i) => (
              <div key={i} className="card">
                <h3>{c.name}</h3>
                <p>{c.issuer}</p>
                <span>{c.year}</span>
              </div>
            ))}
          </section>

          <section>
            <h2>Achievements</h2>
            <ul>
              {data?.achievements?.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </section>

        </div>

      </div>

    </div>
  );
}

export default App;