import { Target, Heart, Award, TrendingUp } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Card from '../components/Card';
import './About.css';

function About() {
  const values = [
    {
      icon: <Target size={28} />,
      title: 'Mission Driven',
      description: 'We are committed to delivering exceptional digital solutions that empower businesses to reach their full potential.',
    },
    {
      icon: <Heart size={28} />,
      title: 'Client First',
      description: 'Our clients are at the heart of everything we do. We build lasting relationships based on trust and transparency.',
    },
    {
      icon: <Award size={28} />,
      title: 'Quality Standards',
      description: 'We maintain the highest standards in code quality, design excellence, and project delivery.',
    },
    {
      icon: <TrendingUp size={28} />,
      title: 'Continuous Growth',
      description: 'We stay ahead of industry trends and continuously evolve our skills to provide cutting-edge solutions.',
    },
  ];

  const stats = [
    { number: '100+', label: 'Projects Completed' },
    { number: '50+', label: 'Happy Clients' },
    { number: '5+', label: 'Years Experience' },
    { number: '98%', label: 'Client Satisfaction' },
  ];

  return (
    <PageTransition>
      <section className="section about-hero">
        <div className="container">
          <h1 className="section-title">About Us</h1>
          <p className="section-subtitle">
            Building the future of web development, one project at a time
          </p>

          <div className="about-content">
            <div className="about-text">
              <h2 className="about-heading">Who We Are</h2>
              <p className="about-paragraph">
                We are a team of passionate developers, designers, and innovators
                dedicated to creating exceptional digital experiences. With years of
                experience in web development, we've helped businesses of all sizes
                achieve their goals through cutting-edge technology and creative solutions.
              </p>
              <p className="about-paragraph">
                Our approach combines technical expertise with a deep understanding
                of user needs, ensuring that every project we deliver not only looks
                great but also performs flawlessly and drives real business results.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <p className="section-subtitle">
            The principles that guide everything we do
          </p>

          <div className="values-grid">
            {values.map((value, index) => (
              <Card key={index} delay={index * 0.1}>
                <div className="card-icon">{value.icon}</div>
                <h3 className="card-title">{value.title}</h3>
                <p className="card-description">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <h3 className="stat-number">{stat.number}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export default About;
