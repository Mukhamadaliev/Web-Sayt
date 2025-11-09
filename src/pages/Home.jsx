import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, Users } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Card from '../components/Card';
import './Home.css';

function Home() {
  return (
    <PageTransition>
      <section className="hero">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="hero-title">
              Build Amazing
              <span className="gradient-text"> Digital Experiences</span>
            </h1>
            <p className="hero-description">
              We create modern, responsive, and high-performance web applications
              that help your business grow and succeed in the digital world.
            </p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn btn-primary">
                Get Started <ArrowRight size={20} />
              </Link>
              <Link to="/projects" className="btn btn-secondary">
                View Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">
            We deliver exceptional results with cutting-edge technology
          </p>

          <div className="features-grid">
            <Card delay={0}>
              <div className="card-icon">
                <Zap size={28} />
              </div>
              <h3 className="card-title">Lightning Fast</h3>
              <p className="card-description">
                Optimized performance and blazing-fast load times ensure the best
                user experience for your visitors.
              </p>
            </Card>

            <Card delay={0.1}>
              <div className="card-icon">
                <Shield size={28} />
              </div>
              <h3 className="card-title">Secure & Reliable</h3>
              <p className="card-description">
                Built with security best practices and reliable infrastructure
                to keep your data safe and applications running smoothly.
              </p>
            </Card>

            <Card delay={0.2}>
              <div className="card-icon">
                <Users size={28} />
              </div>
              <h3 className="card-title">User Focused</h3>
              <p className="card-description">
                Designed with your users in mind, delivering intuitive
                interfaces and seamless experiences across all devices.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="cta-title">Ready to Start Your Project?</h2>
            <p className="cta-description">
              Let's work together to bring your ideas to life with modern web technology
            </p>
            <Link to="/contact" className="btn btn-primary">
              Contact Us Today
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}

export default Home;
