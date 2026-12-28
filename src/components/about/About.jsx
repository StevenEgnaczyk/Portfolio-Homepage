import React from 'react'
import ohioStateLogo from '../../assets/Logos/OhioState.png'
import './about.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container about__layout">
        <div className="about__intro">
          <p className="section-label">about</p>
          <h2 className="section-heading">From software engineering to product management</h2>
          <p className="about__copy">
            At Insurify, I work with designers and engineers to make insurance quotes more accurate
            and resolve payment issues. I use SQL, experiments, and support tickets to decide
            what to fix and measure whether it worked.
          </p>
          <p className="about__copy about__copy--secondary">
            I started in software engineering, then worked on mortgage data at Vanguard while
            teaching computer science and earning my master’s at Ohio State. Outside work,
            I build browser games and data tools. I also published computer science lectures
            on YouTube as NullPointerException.
          </p>
        </div>

        <div className="about__meta">
          <div className="about__meta-block">
            <h3>// education</h3>
            <ul className="about__education">
              <li>
                <img
                  src={ohioStateLogo}
                  alt=""
                  className="about__edu-logo"
                  loading="lazy"
                  decoding="async"
                />
                <div className="about__edu-text">
                  <strong>MS, Computer Science, AI Specialization</strong>
                  <span>THE Ohio State University · 2024–2025</span>
                </div>
              </li>
              <li>
                <img
                  src={ohioStateLogo}
                  alt=""
                  className="about__edu-logo"
                  loading="lazy"
                  decoding="async"
                />
                <div className="about__edu-text">
                  <strong>BS, Computer Science</strong>
                  <span>THE Ohio State University · 2020–2024</span>
                </div>
              </li>
            </ul>
          </div>
          <div className="about__meta-block">
            <h3>// focuses</h3>
            <ul className="about__focus">
              <li>Product development</li>
              <li>User research</li>
              <li>Experimentation</li>
              <li>Data analysis</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
