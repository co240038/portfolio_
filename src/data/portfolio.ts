// ============================================================
// EDIT EVERYTHING HERE — this file drives the whole site.
// ============================================================

export const site = {
  name: "Angela H. Aquino",
  title: "Angela H. Aquino — Computer Science Student & Full-Stack Developer",
  description:
    "Portfolio of Angela H. Aquino, a 3rd-year Computer Science student at AdZU building projects in data science, information retrieval, and full-stack web development.",
  github: "https://github.com/co240038",
  linkedin: "https://www.linkedin.com/in/angela-aquino-550403331/",
  email: "angela.aquino.contacts@gmail.com",
  location: "Zamboanga City, Philippines",
}

export const about = {
  headline: "I build tools that turn messy data into useful answers.",
  bio: [
    "I'm Angela, a 3rd-year Computer Science student at Ateneo de Zamboanga University and a full-stack developer from Zamboanga City. My first two years were mostly about learning the fundamentals. I didn't start building real projects until third year, when I wanted something concrete to show for the skills I was picking up.",
    "Lately I've been drawn to data science and AI, especially forecasting, information retrieval, and document processing, and I'm working toward a career in that field. I like projects built on real data and honest evaluation, where the numbers have to back up the claims.",
  ],
  skills: [
    "Python", "FastAPI", "PHP", "MySQL", "Java", "C++", "TypeScript",
    "React", "Electron", "SQLite", "Godot", "scikit-learn", "Git",
  ],
}

export interface Project {
  slug: string
  name: string
  tagline: string
  description: string
  tech: string[]
  github?: string
  demo?: string
  image?: string        // path in /public, e.g. "/projects/paper-mining.png"
  featured?: boolean
  year?: string
  badge?: string        // e.g. "Coursework"
}

export const projects: Project[] = [
  {
    slug: "fuel-forecast-ph",
    name: "Philippine Fuel Price Forecast",
    tagline: "Weekly forecast of DOE pump-price adjustments, with a live dashboard",
    description:
      "An experimental forecast of weekly gasoline, diesel, and kerosene price adjustments, predicting hike/rollback/flat probabilities validated with walk-forward testing against real baselines. Live Streamlit dashboard with automated data pipelines.",
    tech: ["Python", "scikit-learn", "Pandas", "Streamlit", "GitHub Actions"],
    github: "https://github.com/co240038/fuel-forecast-ph",
    demo: "https://fuel-forecast-ph.streamlit.app/",
    image: "/projects/fuel-forecast.png",
    featured: true,
    year: "2026",
  },
  {
    slug: "registrar-archiving",
    name: "AdZU Registrar Document Archiving System",
    tagline: "Offline desktop app for digitizing and archiving student records",
    description:
      "A Windows desktop application for the University Registrar's Office to scan, organize, search, and retrieve student records, with role-based accounts, backups, and activity logging. Built with a team.",
    tech: ["Electron", "React", "TypeScript", "SQLite"],
    github: "https://github.com/co240038/registrar-document-archiving-management-system",
    demo: "https://github.com/co240038/registrar-document-archiving-management-system/releases/tag/v1.1.1",
    image: "/projects/registrar-archiving.png",
    badge: "Coursework",
    featured: true,
    year: "2026",
  },
  {
    slug: "worka-ph",
    name: "WORKA PH",
    tagline: "Job matching platform for Zamboanga City",
    description:
      "A PHP/MySQL web platform for local job discovery, covering worker profiles, employer postings, applications, and ratings. Built as a team project aligned with UN SDG 8 (Decent Work).",
    tech: ["PHP", "MySQL", "HTML/CSS", "Tailwind CSS"],
    github: "https://github.com/co240038/worka-ph",
    image: "/projects/worka-ph.png",
    badge: "Coursework",
    featured: true,
    year: "2026",
  },
  {
    slug: "algorithmic-benchmarking",
    name: "Algorithmic Benchmarking & Analysis System",
    tagline: "Nine classic algorithms implemented from scratch in C++17",
    description:
      "From-scratch C++17 implementations of linear/binary search and eight sorting algorithms, with no STL shortcuts, correctness checks, and median-of-trials timing exported to CSV/JSON.",
    tech: ["C++17", "Make"],
    github: "https://github.com/co240038/Algorithmic-Benchmarking-Analysis-System",
    badge: "Coursework",
    year: "2026",
  },
  {
    slug: "simplepos",
    name: "SimplePOS",
    tagline: "Point-of-sale desktop app (2nd-year OOP project)",
    description:
      "A lightweight Java Swing point-of-sale for a fast-food menu: cart management, subtotals, tax, and checkout. My first project posted to GitHub.",
    tech: ["Java", "Swing"],
    github: "https://github.com/co240038/SimplePOS",
    badge: "Coursework",
    year: "2025",
  },
  {
    slug: "double-trouble",
    name: "Double Trouble",
    tagline: "2D turn-based card battle game (2nd-year Data Structures project)",
    description:
      "A Godot 4.5 card battle game where you manage mana, draw cards, and attack, defend, or heal against a computer opponent.",
    tech: ["Godot", "GDScript"],
    github: "https://github.com/co240038/DOUBLE-TROUBLE-Game-",
    badge: "Coursework",
    year: "2025",
  },
]

export interface Post {
  slug: string
  title: string
  date: string
  excerpt: string
  tags: string[]
  content: string   // simple markdown-ish; rendered as paragraphs/bullets
}

export const posts: Post[] = [
  {
    slug: "i-didnt-build-anything-until-third-year",
    title: "I Didn't Build Anything Until Third Year: Here's Why That Changed",
    date: "2025-12-15",
    excerpt:
      "An honest reflection on starting late, what actually made me start building, and where I'm headed next.",
    tags: ["reflections", "learning"],
    content: `When I started my Computer Science degree at Ateneo de Zamboanga University, I had the usual first-year experience: lectures, quizzes, and the slow realization that knowing about programming and being able to build things are different skills. My first two years were mostly about keeping up, learning syntax, data structures, and object-oriented concepts, without really putting them together into projects of my own.

It wasn't that I didn't want to build. I just didn't feel like I had anything worth showing. Every idea felt too small, too cliché, or too far beyond what I could actually finish. So I kept waiting until I knew enough first.

What finally pushed me was simpler than I expected. I wanted to apply for things, internships, scholarships, maybe someday a job, and every application asked the same question: show me what you've built. I didn't have an answer. That felt bad enough to change my behavior.

So in my third year, I started building. Not perfectly, and not always well, but consistently. My first projects were classroom assignments that I took more seriously than required: a point-of-sale app in Java Swing for my OOP course and a turn-based card battle game in Godot for Data Structures. They weren't glamorous, but they were mine, and finishing them taught me more than any lecture had.

It was also my group's first time using GitHub properly. The commits were minimal because we were still passing updates around through Google Drive. We wanted version control and a way to keep old versions, so we pushed what we had and learned Git the practical way, by needing it.

From there, things snowballed. I built a job-matching platform for workers in Zamboanga City, an offline record-archiving system for my university's Registrar office, a C++ benchmarking suite that reimplements classic algorithms from scratch, and, my favorite so far, an experimental forecast of Philippine fuel price adjustments that I deployed and still maintain with automated data pipelines.

The gap between learning and building was never about knowledge. I knew enough to start much earlier than I did. What I was missing was a reason to be uncomfortable, to ship something imperfect and learn from real users and real data instead of hypothetical exercises.

These days I'm especially interested in data science and AI, particularly information retrieval, document processing, and forecasting, and prompt engineering is a skill I'm trying to build alongside them. My goal is to keep working on projects that solve real problems, evaluate them honestly, and eventually turn this portfolio into a career in the field.

If you're a student waiting until you know enough to start building, you already know enough. Pick something small, finish it, and let it be bad at first. The portfolio builds itself from there.
`,
  },
]
