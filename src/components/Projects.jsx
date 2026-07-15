import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import ProjectModal from './ProjectModal';

import img1 from '../assets/image/project/project1.png';
import img2 from '../assets/image/project/project2.png';
import img3 from '../assets/image/project/project3.png';

const projects = [
  {
    id: 1,
    title: 'TaskFlow Web',
    subtitle: 'SaaS Style Task Management',
    description:
      'A modern SaaS-style Kanban task board with full drag-and-drop support, card editing, and local persistence.',
    image: img1,
    tags: ['React', 'TypeScript', 'TailwindCSS', 'dnd-kit'],
    githubUrl: 'https://github.com/ivansoftware/TaskFlow-Web-',
    features: [
      'Interactive Kanban board with drag-and-drop columns',
      'Task card creation, editing, and deletion',
      'Local storage persistence for offline use',
      'Responsive design styled with Tailwind CSS',
    ],
  },
  {
    id: 2,
    title: 'ZenList',
    subtitle: 'Clean Aesthetic To-Do List',
    description:
      'A minimalist, clean to-do app with a clutter-free design, dark mode, categories, and custom transition animations.',
    image: img2,
    tags: ['React', 'JavaScript', 'CSS Modules'],
    githubUrl: 'https://github.com/ivansoftware/ZenList-',
    features: [
      'Minimalist design with light and dark mode support',
      'Smooth task transition and completion animations',
      'Task category filters with custom colors',
      'Responsive layout optimized for mobile and desktop',
    ],
  },
  {
    id: 3,
    title: 'SyncTask',
    subtitle: 'Professional Team Collaboration Dashboard',
    description:
      'A professional enterprise-grade team collaboration dashboard featuring real-time task syncing, milestones, and project analytics.',
    image: img3,
    tags: ['Next.js', 'React', 'MongoDB', 'Express'],
    githubUrl: 'https://github.com/ivansoftware/SyncTask1',
    features: [
      'Interactive project analytics and progress charts',
      'Real-time task synchronization for team members',
      'Milestones tracking and task prioritization',
      'Detailed activity logs and project status updates',
    ],
  },
];

export default function Projects() {
  const [ref, isVisible] = useScrollAnimation();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section id="projects" className="py-24 bg-white">
        <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-8">

          {/* ── Header ── */}
          <div className={`flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14 anim-fade-up ${isVisible ? 'visible' : ''}`}>
            <div>
              <div className="w-14 h-14 bg-neutral-100 rounded-2xl flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-neutral-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <p className="text-xs font-bold text-neutral-400 tracking-[0.2em] uppercase mb-3">
                Featured Projects
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">
                Some Things I've Built
              </h2>
            </div>
          </div>

          {/* ── Project grid ── */}
          <div className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-7 stagger ${isVisible ? 'visible' : ''}`}>
            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group text-left bg-white rounded-2xl overflow-hidden border border-neutral-100
                  transition-all duration-400 hover:-translate-y-2 hover:shadow-xl hover:shadow-neutral-200/50
                  hover:border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2"
              >
                {/* image */}
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* hover overlay */}
                  <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/30
                    transition-colors duration-300 flex items-center justify-center">
                    <span className="text-white text-sm font-semibold bg-neutral-900/70 backdrop-blur-sm px-4 py-2 rounded-full
                      opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0
                      transition-all duration-300">
                      View Details →
                    </span>
                  </div>
                </div>

                {/* info */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-neutral-900 mb-1.5 group-hover:text-neutral-700 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-sm text-neutral-500 leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-semibold text-neutral-500 bg-neutral-100 px-3 py-1 rounded-full
                          group-hover:bg-neutral-200/60 transition-colors duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* ── Modal ── */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
