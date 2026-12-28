import React, { useState, useEffect } from 'react'
import './Projects.css'

const projectsData = [
  {
    title: 'Daily Conquest',
    category: 'software-development',
    description:
      'A browser strategy game where everyone gets the same 6v6 battle each day. A date seed selects both teams and one of four maps.',
    tags: ['JavaScript', 'Seeded RNG', 'Turn-based tactics'],
    images: [
      require('../../assets/Projects/DailyConquest/board.jpg'),
      require('../../assets/Projects/DailyConquest/move.jpg'),
      require('../../assets/Projects/DailyConquest/aim.jpg'),
    ],
    imageDescriptions: [
      'Two teams line up on opposite sides of the Aurora battlefield.',
      'Blue tiles show where Gastly can move on the Aurora battlefield.',
      'Gastly aims an attack using directional arrows and a highlighted target tile.',
    ],
    githubLink: '',
    demoLink: 'https://aurora-daily-battle-15.chippernova10.chatgpt.site/',
    demoLabel: 'Play today’s battle',
    dates: { start: new Date(2026, 11), end: 'Present' },
  },
  {
    title: 'Spotify Genie',
    category: 'machine-learning',
    description:
      'Recommends songs from playlist signals, lyrics, and machine learning models.',
    tags: ['Python', 'Flask', 'React', 'Docker', 'TensorFlow'],
    images: [
      require('../../assets/Projects/SpotifyGenie/SpotifyGenie_1.png'),
      require('../../assets/Projects/SpotifyGenie/SpotifyGenie_2.png'),
      require('../../assets/Projects/SpotifyGenie/SpotifyGenie_3.png'),
    ],
    githubLink: 'https://github.com/LukeAMcSherry/CSE5914-SpotifyGroup',
    demoLink: '',
    dates: { start: new Date(2024, 0), end: new Date(2024, 4) },
  },
  {
    title: 'Sorting Visualizer',
    category: 'software-development',
    description: 'Real-time visualization of classic sorting algorithms in Java.',
    tags: ['Java'],
    images: [
      require('../../assets/Projects/SortingAlgorithmVisualizer/SortingAlgorithmVisualizer_1.png'),
      require('../../assets/Projects/SortingAlgorithmVisualizer/SortingAlgorithmVisualizer_2.png'),
      require('../../assets/Projects/SortingAlgorithmVisualizer/SortingAlgorithmVisualizer_3.png'),
      require('../../assets/Projects/SortingAlgorithmVisualizer/SortingAlgorithmVisualizer_4.png'),
    ],
    githubLink: 'https://github.com/StevenEgnaczyk/Sorting-Algorithm-Visualizer',
    demoLink: '',
    dates: { start: new Date(2019, 11), end: new Date(2020, 5) },
  },
  {
    title: 'Legend of Zelda Game',
    category: 'software-development',
    description: 'Recreation of the first Legend of Zelda dungeon in C++.',
    tags: ['C++'],
    images: [
      require('../../assets/Projects/LegendOfZelda/LOZ_3.png'),
      require('../../assets/Projects/LegendOfZelda/LOZ_2.png'),
      require('../../assets/Projects/LegendOfZelda/LOZ_1.png'),
    ],
    githubLink: 'https://github.com/StevenEgnaczyk/Legend-of-Zelda-Game',
    demoLink: '',
    dates: { start: new Date(2022, 8), end: new Date(2022, 11) },
  },
  {
    title: 'NBA Stats API',
    category: 'data-science',
    description: 'Compare all 30 NBA teams with their opponents across two seasons. A nightly pipeline validates new box scores before the API turns them into charts.',
    tags: ['Python', 'Flask', 'Matplotlib', 'GitHub Actions'],
    images: [
      require('../../assets/Projects/NBA API/nba_1.png'),
      require('../../assets/Projects/NBA API/nba_2.png'),
      require('../../assets/Projects/NBA API/nba_3.png'),
    ],
    githubLink: 'https://github.com/StevenEgnaczyk/NBA-Statistics-Visualizer',
    demoLink: '/nba-api',
    dates: { start: new Date(2024, 7), end: new Date(2026, 11) },
  },
  {
    title: 'NullPointerException',
    category: 'other',
    description: 'Educational CS YouTube channel with general-purpose lectures.',
    tags: ['YouTube'],
    images: [
      require('../../assets/Projects/NullPointerException/NullPointerException_1.png'),
      require('../../assets/Projects/NullPointerException/NullPointerException_2.png'),
      require('../../assets/Projects/NullPointerException/NullPointerException_3.png'),
    ],
    githubLink: '',
    demoLink: 'https://www.youtube.com/channel/UCmWDlvMYYEbW42B8JyxFBcA',
    dates: { start: new Date(2019, 5), end: new Date(2022, 5) },
  },
  {
    title: 'Portfolio Homepage',
    category: 'software-development',
    description: 'Personal site for projects, experience, and contact.',
    tags: ['React', 'Vercel'],
    images: [
      require('../../assets/Projects/Portfolio Homepage/Portfolio_1.png'),
      require('../../assets/Projects/Portfolio Homepage/Portfolio_2.png'),
      require('../../assets/Projects/Portfolio Homepage/Portfolio_3.png'),
    ],
    githubLink: 'https://github.com/StevenEgnaczyk/Portfolio-Homepage',
    demoLink: 'https://stevenegg.com/',
    dates: { start: new Date(2024, 7), end: 'Present' },
  },
  {
    title: 'DataBaseD',
    category: 'software-development',
    description: 'Shared library for study guides, notes, and course materials.',
    tags: ['React', 'Firebase', 'Firestore'],
    images: [
      require('../../assets/Projects/Databased/Databased_1.png'),
      require('../../assets/Projects/Databased/Databased_2.png'),
      require('../../assets/Projects/Databased/Databased_3.png'),
    ],
    githubLink: 'https://github.com/StevenEgnaczyk/DatabaseD',
    demoLink: '',
    dates: { start: new Date(2024, 9), end: 'Present' },
  },
  {
    title: 'LockedIn',
    category: 'software-development',
    description: '3D LinkedIn network explorer built with react-force-graph.',
    tags: ['React', 'Firestore', 'Firebase', 'Hackathon'],
    images: [
      require('../../assets/Projects/LockedIn/LockedIn-1.png'),
      require('../../assets/Projects/LockedIn/LockedIn-2.png'),
      require('../../assets/Projects/LockedIn/LockedIn-3.png'),
    ],
    githubLink: 'https://github.com/StevenEgnaczyk/LockedIn',
    demoLink: '/locked-in',
    dates: { start: new Date(2024, 9), end: new Date(2024, 9) },
  },
  {
    title: 'Infinigrams',
    category: 'software-development',
    description: 'Solve nonograms from numbered clues, share seeded boards, or turn a photo into a puzzle.',
    tags: ['React', 'TypeScript', 'Vite'],
    images: [
      require('../../assets/Projects/Infinigrams/Infinigrams_1.png'),
      require('../../assets/Projects/Infinigrams/Infinigrams_2.png'),
      require('../../assets/Projects/Infinigrams/Infinigrams_3.png'),
      require('../../assets/Projects/Infinigrams/Infinigrams_4.png'),
    ],
    imageDescriptions: [
      'Partially solved nonogram with filled squares and X marks below numbered clues.',
      'Random puzzle setup for a 10 by 15 grid on medium difficulty with the seed harbor.',
      'Photo import showing the Ohio State seal beside its nonogram preview.',
      'Completed Ohio State puzzle with the solution highlighted in green by Auto Solve.',
    ],
    githubLink: 'https://github.com/StevenEgnaczyk/infinigrams',
    demoLink: 'https://stevenegnaczyk.github.io/infinigrams',
    dates: { start: new Date(2025, 1), end: 'Present' },
  },
]

projectsData.sort((a, b) => {
  if (a.dates.end === 'Present' && b.dates.end === 'Present') {
    return b.dates.start - a.dates.start
  }
  if (a.dates.end === 'Present') return -1
  if (b.dates.end === 'Present') return 1
  return b.dates.end - a.dates.end
})

const categories = [
  { id: 'all', label: 'All' },
  { id: 'data-science', label: 'Data' },
  { id: 'machine-learning', label: 'ML' },
  { id: 'software-development', label: 'Software' },
  { id: 'other', label: 'Other' },
]

const formatDate = (date) => {
  if (date === 'Present') return 'Present'
  return date instanceof Date && !isNaN(date)
    ? `${date.toLocaleString('default', { month: 'short' })} ${date.getFullYear()}`
    : 'Present'
}

const Project = ({ project }) => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [failedSlides, setFailedSlides] = useState([])

  const nextSlide = () => setCurrentSlide((slide) => (slide + 1) % project.images.length)

  const prevSlide = () =>
    setCurrentSlide((slide) => (slide - 1 + project.images.length) % project.images.length)

  const handleCarouselKeyDown = (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      if (event.key === 'ArrowLeft') prevSlide()
      else nextSlide()
    }
  }

  return (
    <article className="project">
      <div className="project__media" role="group" aria-label={`${project.title} screenshots`}>
        {failedSlides.includes(currentSlide) ? (
          <p className="project__unavailable">Screenshot unavailable</p>
        ) : (
          <img
            key={currentSlide}
            src={project.images[currentSlide]}
            alt={project.imageDescriptions?.[currentSlide] || project.title}
            className="project__img"
            loading="lazy"
            decoding="async"
            onError={() => setFailedSlides((slides) => [...slides, currentSlide])}
          />
        )}
        {project.images.length > 1 && (
          <div className="project__controls">
            <button type="button" className="project__nav" onClick={prevSlide} onKeyDown={handleCarouselKeyDown} aria-label="Previous image">
              ‹
            </button>
            <span className="project__count" aria-live="polite" aria-atomic="true">
              {currentSlide + 1} / {project.images.length}
            </span>
            <button type="button" className="project__nav" onClick={nextSlide} onKeyDown={handleCarouselKeyDown} aria-label="Next image">
              ›
            </button>
          </div>
        )}
      </div>

      <div className="project__body">
        <header className="project__meta">
          <h3 className="project__title">{project.title}</h3>
          <p className="project__dates">
            {formatDate(project.dates.start)} – {formatDate(project.dates.end)}
          </p>
        </header>
        <p className="project__description">{project.description}</p>
        <div className="project__tags">
          {project.tags.map((tag) => (
            <span key={tag} className={`tag ${tag.toLowerCase().replace(/\s+/g, '-')}-tag`}>
              {tag}
            </span>
          ))}
        </div>
        <div className="project__actions">
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
          {project.demoLink && (
            project.demoLink.startsWith('http') ? (
              <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
                {project.demoLabel || 'Live demo'}
              </a>
            ) : (
              <a href={project.demoLink}>
                {project.demoLabel || 'Live demo'}
              </a>
            )
          )}
        </div>
      </div>
    </article>
  )
}

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [projectsPerPage, setProjectsPerPage] = useState(() =>
    window.innerWidth > 800 ? 5 : 4
  )

  useEffect(() => {
    const updateProjectsPerPage = () => {
      setProjectsPerPage(window.innerWidth > 800 ? 5 : 4)
    }
    updateProjectsPerPage()
    window.addEventListener('resize', updateProjectsPerPage)
    return () => window.removeEventListener('resize', updateProjectsPerPage)
  }, [])

  const handleTabChange = (category) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const filteredProjects = projectsData.filter(
    (project) => selectedCategory === 'all' || project.category === selectedCategory
  )

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / projectsPerPage))
  const visiblePage = Math.min(currentPage, totalPages)
  const indexOfLastProject = visiblePage * projectsPerPage
  const indexOfFirstProject = indexOfLastProject - projectsPerPage
  const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject)

  // A resize can remove the last page. Clamp before slicing so projects never disappear.
  useEffect(() => {
    setCurrentPage((page) => Math.min(page, totalPages))
  }, [totalPages])

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <p className="section-label">projects</p>
        <h2 className="section-heading">Selected work</h2>
        <p className="section-lede">
          Side projects I work on in my free time.
        </p>

        <div className="project-tabs" role="group" aria-label="Project categories">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedCategory === cat.id}
              className={`project-tab ${selectedCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => handleTabChange(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="projects">
          {currentProjects.map((project) => (
            <Project key={project.title} project={project} />
          ))}
        </div>

        {totalPages > 1 && (
          <nav className="pagination" aria-label="Project pages">
            <button
              type="button"
              onClick={() => setCurrentPage(visiblePage - 1)}
              disabled={visiblePage === 1}
            >
              Previous
            </button>
            <span aria-live="polite" aria-atomic="true">
              {visiblePage} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setCurrentPage(visiblePage + 1)}
              disabled={visiblePage === totalPages}
            >
              Next
            </button>
          </nav>
        )}
      </div>
    </section>
  )
}

export default Projects
