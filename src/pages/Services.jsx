import { Code, Smartphone, Palette, Rocket, Database, LineChart } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Card from '../components/Card';
import './Services.css';

function Services() {
  const services = [
    {
      icon: <Code size={32} />,
      title: 'Web Development',
      description: 'Custom web applications built with modern frameworks like React, Vue, and Next.js for optimal performance and scalability.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Cross-Browser Compatible'],
    },
    {
      icon: <Smartphone size={32} />,
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications that deliver seamless experiences on iOS and Android devices.',
      features: ['React Native', 'iOS & Android', 'Offline Support', 'Push Notifications'],
    },
    {
      icon: <Palette size={32} />,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive interfaces designed to engage users and provide exceptional experiences across all touchpoints.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    },
    {
      icon: <Rocket size={32} />,
      title: 'Performance Optimization',
      description: 'Speed optimization and performance tuning to ensure your applications load fast and run smoothly.',
      features: ['Code Splitting', 'Lazy Loading', 'CDN Integration', 'Caching Strategies'],
    },
    {
      icon: <Database size={32} />,
      title: 'Backend Development',
      description: 'Robust backend systems and APIs built with Node.js, Python, and modern cloud infrastructure.',
      features: ['REST APIs', 'GraphQL', 'Database Design', 'Cloud Deployment'],
    },
    {
      icon: <LineChart size={32} />,
      title: 'Analytics & SEO',
      description: 'Data-driven insights and search engine optimization to help your business grow and reach the right audience.',
      features: ['SEO Audit', 'Analytics Setup', 'Conversion Tracking', 'Performance Reports'],
    },
  ];

  return (
    <PageTransition>
      <section className="section services-hero">
        <div className="container">
          <h1 className="section-title">Our Services</h1>
          <p className="section-subtitle">
            Comprehensive solutions to transform your digital presence
          </p>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <div className="services-grid">
            {services.map((service, index) => (
              <Card key={index} delay={index * 0.1}>
                <div className="service-card">
                  <div className="card-icon service-icon">{service.icon}</div>
                  <h3 className="card-title">{service.title}</h3>
                  <p className="card-description">{service.description}</p>
                  <ul className="service-features">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="service-feature">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <h2 className="section-title">Our Process</h2>
          <p className="section-subtitle">
            A streamlined approach to delivering exceptional results
          </p>

          <div className="process-timeline">
            <div className="process-step">
              <div className="process-number">01</div>
              <h3 className="process-title">Discovery</h3>
              <p className="process-description">
                We start by understanding your goals, challenges, and vision for the project.
              </p>
            </div>

            <div className="process-step">
              <div className="process-number">02</div>
              <h3 className="process-title">Design</h3>
              <p className="process-description">
                Creating wireframes and designs that bring your vision to life.
              </p>
            </div>

            <div className="process-step">
              <div className="process-number">03</div>
              <h3 className="process-title">Development</h3>
              <p className="process-description">
                Building robust, scalable solutions using cutting-edge technologies.
              </p>
            </div>

            <div className="process-step">
              <div className="process-number">04</div>
              <h3 className="process-title">Launch</h3>
              <p className="process-description">
                Deploying your project and ensuring everything runs smoothly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export default Services;
