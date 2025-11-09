import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import './Projects.css';

function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A modern online shopping platform with real-time inventory management, secure payment processing, and personalized recommendations.',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: '#',
      github: '#',
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool with real-time updates, team communication, and advanced analytics dashboard.',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React', 'Firebase', 'Material-UI', 'WebSocket'],
      link: '#',
      github: '#',
    },
    {
      title: 'Health & Fitness Tracker',
      description: 'Mobile-first fitness application with workout tracking, nutrition planning, and progress visualization features.',
      image: 'https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React Native', 'GraphQL', 'PostgreSQL', 'Redux'],
      link: '#',
      github: '#',
    },
    {
      title: 'Real Estate Portal',
      description: 'Comprehensive property listing platform with advanced search filters, virtual tours, and integrated mortgage calculators.',
      image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind'],
      link: '#',
      github: '#',
    },
    {
      title: 'Learning Management System',
      description: 'Educational platform with video courses, interactive quizzes, progress tracking, and certification management.',
      image: 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Vue.js', 'Express', 'MySQL', 'AWS'],
      link: '#',
      github: '#',
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for managing multiple social media accounts with scheduling, reporting, and engagement tracking.',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React', 'D3.js', 'Node.js', 'Redis'],
      link: '#',
      github: '#',
    },
  ];

  return (
    <PageTransition>
      <section className="section projects-hero">
        <div className="container">
          <h1 className="section-title">Our Projects</h1>
          <p className="section-subtitle">
            Showcasing our best work and innovative solutions
          </p>
        </div>
      </section>

      <section className="section projects-section">
        <div className="container">
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="project-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="project-image-wrapper">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                  />
                  <div className="project-overlay">
                    <a href={project.link} className="project-link" aria-label="View project">
                      <ExternalLink size={20} />
                    </a>
                    <a href={project.github} className="project-link" aria-label="View code">
                      <Github size={20} />
                    </a>
                  </div>
                </div>
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export default Projects;
