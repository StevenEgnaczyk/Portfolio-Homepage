import React, { useState, useEffect, useRef } from 'react'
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
      'Daily Conquest team preview for the Greenleaf battle.',
      'Two teams face off across the three banners on Greenleaf.',
      'Wigglytuff selected with movement tiles and Hyper Voice details.',
    ],
    githubLink: 'https://github.com/StevenEgnaczyk/Portfolio-Homepage',
    githubLabel: 'Portfolio GitHub',
    demoLink: 'https://aurora-daily-battle-15.chippernova10.chatgpt.site/',
    demoLabel: 'Play today’s battle',
    dates: { start: new Date(2026, 11), end: 'Present' },
  },
  {
    title: 'Style Bot',
    category: 'software-development',
    description: 'Search a digital closet by color, brand, or clothing type. Plan a week of outfits using pieces you own, the weather, and the occasion.',
    tags: ['JavaScript', 'Personalization', 'Outfit planning'],
    images: [
      require('../../assets/Projects/StyleBot/closet.jpg'),
      require('../../assets/Projects/StyleBot/outfits.jpg'),
    ],
    imageDescriptions: [
      'Style Bot closet with clothing photos and category filters.',
      'An outfit suggestion for mild weather and a casual day.',
    ],
    dates: { start: new Date(2026, 11), end: 'Present' },
  },
  {
    title: 'Family Tree',
    category: 'software-development',
    description: 'Explore generations of a family through an interactive tree and a timeline that connects life events to historical records.',
    tags: ['JavaScript', 'Data visualization', 'Genealogy'],
    previewNote: 'Private archive. These illustrations use entirely fictional people and records.',
    images: [
      require('../../assets/Projects/FamilyTree/tree.jpg'),
      require('../../assets/Projects/FamilyTree/timeline.jpg'),
    ],
    imageDescriptions: [
      'Fictional example of three generations connected in a family tree.',
      'Fictional timeline with events linked to a register, album, and newspaper.',
    ],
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
    imageDescriptions: [
      'Spotify Genie sign-in screen.',
      'Playlist selection with album covers.',
      'Track recommendations with audio previews.',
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
    imageDescriptions: [
      'Unsorted array shown as colored bars.',
      'Partially sorted runs of color.',
      'Sorted array forming a continuous spectrum.',
      'Console controls for choosing a sorting algorithm.',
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
    imageDescriptions: [
      'Dungeon title screen.',
      'Dungeon room with the inventory and life meter visible.',
      'Link facing enemies in a tiled dungeon room.',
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
      require('../../assets/Projects/NBA API/nba_1.jpg'),
      require('../../assets/Projects/NBA API/nba_2.jpg'),
      require('../../assets/Projects/NBA API/nba_3.jpg'),
    ],
    imageDescriptions: [
      'Boston Celtics points against opponent points in 2026–27.',
      'Cleveland assists against opponent turnovers in 2025–26.',
      'Dallas rebounds against opponent points in 2026–27.',
    ],
    githubLink: 'https://github.com/StevenEgnaczyk/NBA-Statistics-Visualizer',
    demoLink: '/nba-api',
    dates: { start: new Date(2024, 7), end: new Date(2024, 8) },
  },
  {
    title: 'NullPointerException',
    category: 'other',
    description: 'Educational CS YouTube channel with general-purpose lectures.',
    tags: ['YouTube'],
    images: [
      require('../../assets/Projects/NullPointerException/NullPointerException_1.jpg'),
      require('../../assets/Projects/NullPointerException/NullPointerException_2.jpg'),
      require('../../assets/Projects/NullPointerException/NullPointerException_3.jpg'),
    ],
    imageDescriptions: [
      'NullPointer Exception channel and introduction to programming trailer.',
      'Computer science tutorials on the Videos tab.',
      'Playlists organized by programming topic.',
    ],
    githubLink: '',
    demoLink: 'https://www.youtube.com/channel/UCmWDlvMYYEbW42B8JyxFBcA',
    demoLabel: 'YouTube channel',
    dates: { start: new Date(2019, 5), end: new Date(2022, 5) },
  },
  {
    title: 'Portfolio Homepage',
    category: 'software-development',
    description: 'Personal site for projects, experience, and contact.',
    tags: ['React', 'Vercel'],
    images: [
      require('../../assets/Projects/Portfolio Homepage/Portfolio_1.jpg'),
      require('../../assets/Projects/Portfolio Homepage/Portfolio_2.jpg'),
      require('../../assets/Projects/Portfolio Homepage/Portfolio_3.jpg'),
    ],
    imageDescriptions: [
      'Portfolio introduction with contact links and illuminated ships.',
      'About section with education and areas of focus.',
      'Experience timeline with the Insurify role expanded.',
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
    imageDescriptions: [
      'Search filters and a list of course files.',
      'Admin dashboard for reviewing users and managing tags.',
      'Document upload with a PDF preview and course tags.',
    ],
    githubLink: 'https://github.com/StevenEgnaczyk/DatabaseD',
    demoLink: '',
    dates: { start: new Date(2024, 9), end: new Date(2024, 10) },
  },
  {
    title: 'LockedIn',
    category: 'software-development',
    description: '3D LinkedIn network explorer built with react-force-graph.',
    tags: ['React', 'Firestore', 'Firebase', 'Hackathon'],
    images: [
      require('../../assets/Projects/LockedIn/LockedIn-1.jpg'),
      require('../../assets/Projects/LockedIn/LockedIn-2.jpg'),
      require('../../assets/Projects/LockedIn/LockedIn-3.jpg'),
    ],
    imageDescriptions: [
      'Clusters of connections in the interactive 3D network.',
      'Profile search results beside the network graph.',
      'Example profile showing a job title and connection date.',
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
    dates: { start: new Date(2025, 1), end: new Date(2025, 1) },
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

const projectDates = ({ start, end }) =>
  [...new Set([formatDate(start), formatDate(end)])].join(' – ')

const ProjectDialog = ({ project, onClose }) => {
  const dialog = useRef(null)
  useEffect(() => {
    dialog.current.showModal()
  }, [])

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
    <dialog
      className="project-dialog"
      ref={dialog}
      aria-labelledby="project-detail-title"
      onClose={onClose}
      onKeyDown={handleCarouselKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close()
      }}
    >
      <div className="project-dialog__content">
        <button type="button" className="project-dialog__close" onClick={() => dialog.current.close()}>
          Close ×
        </button>
        <div className="project__media" role="group" aria-label={`${project.title} screenshots`}>
          <div className="project__frame">
            {failedSlides.includes(currentSlide) ? (
              <p className="project__unavailable">Screenshot unavailable</p>
            ) : (
              <img
                key={currentSlide}
                src={project.images[currentSlide]}
                alt={project.imageDescriptions?.[currentSlide] || project.title}
                className="project__img"
                decoding="async"
                onError={() => setFailedSlides((slides) => [...slides, currentSlide])}
              />
            )}
          </div>
          {project.images.length > 1 && (
            <div className="project__controls">
              <button type="button" className="project__nav" onClick={prevSlide} aria-label="Previous image">
                ‹
              </button>
              <span className="project__count" aria-live="polite" aria-atomic="true">
                {currentSlide + 1} / {project.images.length}
              </span>
              <button type="button" className="project__nav" onClick={nextSlide} aria-label="Next image">
                ›
              </button>
            </div>
          )}
        </div>

        <div className="project__body">
          <header className="project__meta">
            <h3 id="project-detail-title" className="project__title">{project.title}</h3>
            <p className="project__dates">
              {projectDates(project.dates)}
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
          {project.previewNote && <p className="project__description">{project.previewNote}</p>}
          {(project.githubLink || project.demoLink) && (
            <div className="project__actions">
              {project.githubLink && (
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                  {project.githubLabel || 'GitHub'}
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
          )}
        </div>
      </div>
    </dialog>
  )
}

const ProjectCard = ({ project, onOpen }) => {
  const [failed, setFailed] = useState(false)
  return (
    <article className="project">
      <h3 className="project__title">
        <button type="button" aria-haspopup="dialog" onClick={onOpen}>
          {project.title} <span aria-hidden="true">↗</span>
        </button>
      </h3>
      <div className="project__frame">
        {failed ? (
          <p className="project__unavailable">Screenshot unavailable</p>
        ) : (
          <img className="project__img" src={project.images[0]} alt={project.imageDescriptions[0]}
            loading="lazy" decoding="async" onError={() => setFailed(true)} />
        )}
      </div>
      <p className="project__dates">{projectDates(project.dates)}</p>
      <p className="project__description">{project.description}</p>
    </article>
  )
}

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeProject, setActiveProject] = useState(null)
  const filteredProjects = projectsData.filter(
    (project) => selectedCategory === 'all' || project.category === selectedCategory
  )

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-heading">Side Projects</h2>

        <div className="project-tabs" role="group" aria-label="Project categories">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedCategory === cat.id}
              className={`project-tab ${selectedCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="projects">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} onOpen={() => setActiveProject(project)} />
          ))}
        </div>

        {activeProject && (
          <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </div>
    </section>
  )
}

export default Projects
