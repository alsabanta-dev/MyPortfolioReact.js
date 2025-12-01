import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Server,
  Database,
  Layers,
  ArrowRight,
  Globe,
  Terminal,
} from 'lucide-react'

import fintech from '../assets/PayOff.png'
import chatApp from '../assets/ChatApp.png'
import resumeApp from '../assets/MMR.png'
import projectDashboard from '../assets/ProjectManager.png'
import profilePic from '../assets/profile.png'
import type { ReactNode } from 'react'

export default function Home() {
  // --- DATA SOURCE ---
  const personalInfo = {
    name: 'Alsabanta Adeeb',
    title: 'Full Stack Web Developer',
    // WEB-FOCUSED SUMMARY
    summary:
      'I develop scalable web applications and robust backend systems. My focus is on performance, API security, and building intuitive dashboards that solve complex operational problems.',
    email: 'simbadeeb@gmail.com',
    linkedin: 'https://linkedin.com/in/alsabanta',
    github: 'https://github.com/alsabanta-dev',
    avatar: profilePic,
  }

  const skills = {
    backend: [
      'Node.js',
      'Express.js',
      'Socket.io',
      'RESTful APIs',
      'System Design',
    ],
    frontend: ['React.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit'],
    database: [
      'MongoDB (Aggregations)',
      'MySQL',
      'PostgreSQL',
      'Data Modeling',
    ],
    devops: ['Docker', 'AWS (EC2/S3)', 'Git/CI/CD', 'Linux Administration'],
  }

  const projects = [
    {
      id: 3,
      title: 'MatchMyResume SaaS',
      category: 'Consumer Web Product',
      image: resumeApp,
      tech: ['React.js', 'CSS Modules', 'Responsive Design'],
      description:
        'A polished SaaS landing page and application interface for a CV creation tool. Focused on high-conversion UI patterns, semantic HTML5, and ensuring pixel-perfect responsiveness across all device viewports.',
      links: {
        code: 'https://github.com/alsabanta-dev/matchmyresume-frontend',
        demo: 'https://mmr-ui.vercel.app',
      },
    },
    {
      id: 2,
      title: 'Real-Time Chat Ecosystem',
      category: 'Full Stack Web App',
      image: chatApp,
      tech: [
        'MERN Stack',
        'Socket.io',
        'JWT Auth',
        'Event Driven Architecture',
      ],
      description:
        'A scalable instant messaging architecture. Built the backend using Node.js and Socket.io to handle concurrent connections and real-time event broadcasting. Features include persistent message history (MongoDB) and secure JWT authentication.',
      links: {
        code: 'https://github.com/alsabanta-dev/Chat-App-Frontend',
        demo: '',
      },
    },
    {
      id: 1,
      title: 'Project Management Dashboard',
      category: 'B2B Web Application',
      image: projectDashboard,
      tech: ['React.js', 'Node.js', 'Admin Panel', 'Data Visualization'],
      description:
        'A centralized web platform for managing client lifecycles and project tracking. Engineered a robust CRUD backend to handle complex data relationships, delivering a clean, tabular interface for administrative teams to monitor operational status in real-time.',
      links: {
        code: 'https://github.com/alsabanta-dev/Project-Manager',
        demo: '',
      },
    },
    {
      id: 4,
      title: 'PayOff App',
      category: 'FinTech Architecture',
      image: fintech,
      tech: ['Kotlin', 'Secure APIs', 'Transaction Logic'],
      description:
        'Designed the security architecture for a financial utility system. Implemented logic for handling electricity bill payments and telecom transfers, ensuring data integrity and secure communication between the client and banking APIs.',
      links: { code: '', demo: '' },
    },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-teal-500/30 overflow-x-hidden">
      {/* Hero Section with Profile Image */}
      <header className="max-w-6xl mx-auto px-6 py-20 md:py-32">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-20">
          {/* Text Content */}
          <div className="md:w-2/3 space-y-6 animate-fade-in-up">
            <p className="text-teal-400 font-mono text-sm tracking-widest uppercase">
              Hi, I am {personalInfo.name}
            </p>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-100 tracking-tight">
              Building Scalable <br />
              <span className="text-slate-500">Web Architectures.</span>
            </h1>
            <p className="max-w-xl text-lg text-slate-400 leading-relaxed pt-4">
              {personalInfo.summary}
            </p>

            <div className="flex flex-wrap gap-4 pt-8">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-500 transition-all shadow-lg shadow-teal-900/20"
              >
                <Mail size={18} /> Contact Me
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 border border-slate-700 text-slate-300 rounded-lg hover:border-teal-500 hover:text-teal-400 transition-colors"
              >
                <Github size={18} /> View Code
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 border border-slate-700 text-slate-300 rounded-lg hover:border-teal-500 hover:text-teal-400 transition-colors"
              >
                <Linkedin size={18} /> LinkedIn
              </a>
            </div>
          </div>

          <div className="md:w-1/3 flex justify-center relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500 to-slate-800 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity animate-spin [animation-duration:10s]"></div>
            <img
              src={personalInfo.avatar}
              alt={personalInfo.name}
              className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-slate-900 shadow-2xl object-cover transform transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 pb-24 space-y-32">
        {/* Skills Grid */}
        <section>
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
              <Layers className="text-teal-400" /> Tech Stack
            </h3>
            <div className="h-px bg-slate-800 flex-grow"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <SkillColumn
              title="Backend"
              icon={<Server size={20} />}
              items={skills.backend}
            />
            <SkillColumn
              title="Frontend"
              icon={<Globe size={20} />}
              items={skills.frontend}
            />
            <SkillColumn
              title="Database"
              icon={<Database size={20} />}
              items={skills.database}
            />
            <SkillColumn
              title="DevOps"
              icon={<Terminal size={20} />}
              items={skills.devops}
            />
          </div>
        </section>

        {/* Featured Projects */}
        <section>
          <div className="flex items-center gap-4 mb-16">
            <h3 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
              <Code2 className="text-teal-400" /> Selected Works
            </h3>
            <div className="h-px bg-slate-800 flex-grow"></div>
          </div>

          <div className="space-y-24">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`flex flex-col md:flex-row gap-8 items-center ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Image Section - This renders your screenshots */}
                <div className="w-full md:w-3/5 relative group">
                  <div className="absolute inset-0 bg-teal-500/10 group-hover:bg-transparent transition-all duration-300 rounded-xl"></div>
                  {/* Note: Ensure images are in public/assets/ folder */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="rounded-xl shadow-2xl border border-slate-800 w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>

                {/* Content Section */}
                <div className="w-full md:w-2/5 space-y-4">
                  <p className="text-teal-400 font-mono text-xs tracking-widest uppercase">
                    {project.category}
                  </p>
                  <h4 className="text-2xl font-bold text-slate-100">
                    {project.title}
                  </h4>

                  <div className="bg-slate-900 p-6 rounded-lg border border-slate-800 text-slate-400 text-sm leading-relaxed shadow-xl">
                    {project.description}
                  </div>

                  <ul className="flex flex-wrap gap-3 text-xs font-mono text-slate-500 pt-2">
                    {project.tech.map((t) => (
                      <li
                        key={t}
                        className="bg-slate-900 px-2 py-1 rounded text-teal-500/80"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-6 pt-4">
                    {project.links.code && (
                      <a
                        href={project.links.code}
                        className="text-slate-400 hover:text-teal-400 flex items-center gap-2 transition-colors"
                        target="_blank"
                      >
                        <Github size={20} />{' '}
                        <span className="text-sm">Code</span>
                      </a>
                    )}
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        className="text-slate-400 hover:text-teal-400 flex items-center gap-2 transition-colors"
                        target="_blank"
                      >
                        <ExternalLink size={20} />{' '}
                        <span className="text-sm">Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center max-w-2xl mx-auto py-12">
          <h2 className="text-3xl font-bold text-slate-100 mb-6">
            Interested in working together?
          </h2>
          <p className="text-slate-400 mb-8">
            I'm currently looking for new opportunities in Web & Mobile
            development. Whether you have a question or just want to say hi, my
            inbox is always open.
          </p>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border border-teal-500 text-teal-400 rounded hover:bg-teal-500/10 transition-colors font-medium"
          >
            Say Hello <ArrowRight size={18} />
          </a>
        </section>
      </main>

      <footer className="py-8 text-center text-slate-600 text-sm font-mono border-t border-slate-900">
        <p>
          © {new Date().getFullYear()} Alsabanta Adeeb. Built with React &
          Tailwind.
        </p>
      </footer>
    </div>
  )
}

// Helper Component for Skills
const SkillColumn = ({
  title,
  icon,
  items,
}: {
  title: string
  icon: ReactNode
  items: string[]
}) => (
  <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-teal-500/30 transition-colors">
    <div className="flex items-center gap-3 mb-4 text-teal-400">
      {icon}
      <h4 className="font-bold text-slate-200">{title}</h4>
    </div>
    <ul className="space-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="text-sm text-slate-400 hover:text-teal-300 transition-colors cursor-default"
        >
          {item}
        </li>
      ))}
    </ul>
  </div>
)
