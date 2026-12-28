import React, { useState } from 'react'
import './experience.css'

const roles = [
  {
    company: 'Insurify',
    logo: require('../../assets/Logos/Insurify.png'),
    linkedIn: 'https://www.linkedin.com/company/insurify/',
    role: 'Associate Product Manager',
    team: 'Boston, MA',
    period: 'Jun 2025 – Present',
    current: true,
    summary: 'Insurance marketplace · $100M Series B',
    technologies: [
      'SQL', 'Mode', 'Hex', 'Mixpanel', 'Figma', 'GrowthBook',
      'Datadog', 'Salesforce', 'Python', 'Asana',
    ],
    highlights: [
      'Led the launch of tools that help agents compare new quotes, automate carrier portal tasks, and answer questions with an AI chatbot. Agency sales grew 33% quarter over quarter and conversion rose 10%.',
      'Led testing across 100+ insurance API integrations, improving quote accuracy and success rates by 10% and recovering an estimated $1.5M in sales.',
      'Designed and shipped a system that uses past quotes to select vehicle identification numbers. Vehicle-related errors fell 80% in the pilot.',
      'Cut the Insurify Car support ticket rate from 10% to 3% by tracing payment and integration errors in Datadog and working with engineers to fix them.',
      'Led an AI voice agent prototype for inbound service calls so customers could reinstate policies, request ID cards, and make payments by phone.',
    ],
  },
  {
    company: 'Vanguard',
    logo: require('../../assets/Logos/Vanguard.png'),
    linkedIn: 'https://www.linkedin.com/company/vanguard/',
    role: 'Data Analyst',
    team: 'Malvern, PA',
    period: 'Oct 2023 – Jun 2025',
    summary: 'Asset manager · $10T AUM · Fortune 500',
    technologies: ['Python', 'SQL', 'Machine Learning', 'Data Analysis', 'Data Visualization'],
    highlights: [
      'Led cross-functional development of an internal macroeconomic data pipeline aggregating time series data from sources including the Federal Reserve and Bureau of Labor Statistics, improving data accessibility for ML modeling teams.',
      'Scoped and evaluated deep learning approaches to improve housing turnover rate predictions in mortgage-backed securities, testing integration of lagged macroeconomic variables to improve time-series accuracy.',
      'Conducted exploratory data analysis on emerging datasets to assess feasibility for inclusion in production prediction models, informing roadmap decisions on data sourcing.',
    ],
  },
  {
    company: 'Ohio State University',
    logo: require('../../assets/Logos/OhioState.png'),
    linkedIn: 'https://www.linkedin.com/school/the-ohio-state-university/',
    role: 'Graduate Teaching Associate',
    team: 'Columbus, OH',
    period: 'Jun 2024 – Jun 2025',
    summary: 'College of Engineering',
    technologies: ['Java', 'JUnit'],
    highlights: [
      'Taught and supported undergraduate computer science coursework while completing an MS in Computer Science and Engineering with an AI specialization.',
      'Guided students through software engineering fundamentals, testing with JUnit, and core programming concepts.',
      'Led 2 weekly lectures and 2 lab sessions per week for 80+ students across 2 semesters.',
    ],
  },
  {
    company: 'Ab Initio',
    logo: require('../../assets/Logos/AbInitio.png'),
    linkedIn: 'https://www.linkedin.com/company/ab-initio/',
    role: 'Software Engineering Intern',
    team: '',
    period: 'Jun 2023 – Aug 2023',
    summary: 'Enterprise data processing',
    technologies: ['Java', 'Python', 'Oracle', 'Amazon S3', 'SharePoint', 'Git', 'Jenkins'],
    highlights: [
      'Moved file storage into a database, eliminating a dedicated import server and reducing infrastructure costs.',
      'Extended the metadata importer to read from Amazon S3, SharePoint, and Git, and improved data extraction from Excel and Oracle databases.',
    ],
  },
  {
    company: 'Optum',
    logo: require('../../assets/Logos/Optum.png'),
    linkedIn: 'https://www.linkedin.com/company/optum/',
    role: 'Software Engineering Intern',
    team: '',
    period: 'Jun 2022 – Aug 2022',
    summary: 'Healthcare technology',
    technologies: ['Bootstrap', 'SQL', 'jQuery', 'APIs'],
    highlights: [
      'Built an internal web app for 2,500+ users that saved an estimated $250,000 a year.',
      'Added financial forecasting so teams could track project costs and plan budgets.',
      'Demoed the product to senior leaders every two weeks.',
    ],
  },
  {
    company: 'Ohio State University',
    logo: require('../../assets/Logos/OhioState.png'),
    linkedIn: 'https://www.linkedin.com/school/the-ohio-state-university/',
    role: 'Data Scientist',
    team: 'Columbus, OH',
    period: 'May 2022 – Aug 2022',
    summary: 'College of Materials Science',
    technologies: ['TensorFlow', 'Python', 'Deep Learning', 'DREAM.3D', 'GANs'],
    highlights: [
      'Applied TensorFlow and deep learning to model crystallographic symmetries within synthetic microstructures.',
      'Enhanced the architecture of a Wasserstein Generative Adversarial Network to handle higher-dimensional data.',
      'Streamlined synthetic data generation by developing an efficient pipeline using DREAM.3D and Python, enabling the creation of 10,000+ unique microstructure slices for network training.',
    ],
  },
]

const getRoleId = (exp) =>
  `${exp.company}-${exp.period}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const getTimelineYear = (period) => {
  const years = [...period.matchAll(/\d{4}/g)].map((match) => match[0])
  if (years.length === 0) return ''
  if (/present/i.test(period)) return years[0]
  if (years.length === 1 || years[0] === years[1]) return years[0]
  return `${years[0]}–${years[1].slice(2)}`
}

const INITIAL_OPEN_ID = getRoleId(
  roles.find((role) => role.current) ?? roles[0]
)

const Experience = () => {
  const [openId, setOpenId] = useState(INITIAL_OPEN_ID)

  const toggle = (id) => {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <section id="experience" className="experience">
      <div className="container">
        <p className="section-label">experience</p>
        <h2 className="section-heading">Where I&apos;ve worked</h2>
        <p className="section-lede">
          Product at Insurify, data at Vanguard, and engineering internships —
          select a role to see what I&apos;ve worked on.
        </p>

        <ol className="experience__timeline">
          {roles.map((exp) => {
            const id = getRoleId(exp)
            const isOpen = openId === id
            const year = getTimelineYear(exp.period)

            return (
              <li
                key={id}
                className={`experience__item ${exp.current ? 'experience__item--current' : ''} ${isOpen ? 'experience__item--open' : ''}`}
              >
                <time className="experience__year" dateTime={year.slice(0, 4)}>
                  {year}
                </time>
                <div className="experience__marker" aria-hidden="true" />
                <div className="experience__card">
                  <h3 className="experience__card-heading">
                    <button
                      type="button"
                      className="experience__trigger"
                      aria-expanded={isOpen}
                      aria-controls={`experience-panel-${id}`}
                      id={`experience-trigger-${id}`}
                      aria-label={`${exp.role} at ${exp.company}, ${exp.period}`}
                      onClick={() => toggle(id)}
                    >
                      <span className="experience__top">
                        <span className="experience__logo-wrap">
                          <img
                            src={exp.logo}
                            alt=""
                            className="experience__logo"
                            loading="lazy"
                            decoding="async"
                          />
                        </span>
                        <span className="experience__heading">
                          <span className="experience__title-row">
                            <span className="experience__role">{exp.role}</span>
                            {exp.current && <span className="experience__badge">Current</span>}
                          </span>
                          <span className="experience__company">
                            {exp.company}
                            {exp.team ? ` · ${exp.team}` : ''}
                          </span>
                          <span className="experience__period">{exp.period}</span>
                          {exp.summary && (
                            <span className="experience__summary">{exp.summary}</span>
                          )}
                        </span>
                        <span className="experience__chevron" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`experience-panel-${id}`}
                    role="region"
                    aria-labelledby={`experience-trigger-${id}`}
                    className={`experience__panel ${isOpen ? 'is-open' : ''}`}
                    aria-hidden={!isOpen}
                  >
                    <div className="experience__panel-inner">
                      <ul className="experience__highlights">
                        {exp.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <div className="experience__panel-footer">
                        <ul className="experience__technologies">
                          {exp.technologies.map((tech) => (
                            <li
                              key={tech}
                              className={`${tech.toLowerCase().replace(/\s+/g, '-').replace(/\./g, '').replace(/\+/g, 'p')}-tag`}
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                        <a
                          href={exp.linkedIn}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="experience__company-link"
                          aria-label={`View ${exp.company} on LinkedIn`}
                          tabIndex={isOpen ? 0 : -1}
                        >
                          View company
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default Experience
