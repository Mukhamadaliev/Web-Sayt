import { Calendar, Clock, User } from 'lucide-react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import './Blog.css';

function Blog() {
  const posts = [
    {
      title: 'The Future of Web Development in 2024',
      excerpt: 'Explore the latest trends and technologies shaping the future of web development, from AI integration to serverless architectures.',
      author: 'John Smith',
      date: 'Nov 5, 2024',
      readTime: '5 min',
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Technology',
    },
    {
      title: 'Building Scalable React Applications',
      excerpt: 'Learn best practices and architectural patterns for building large-scale React applications that can grow with your business.',
      author: 'Sarah Johnson',
      date: 'Nov 2, 2024',
      readTime: '8 min',
      image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Development',
    },
    {
      title: 'UI/UX Design Principles for 2024',
      excerpt: 'Discover the key design principles and trends that will define user experience in the coming year.',
      author: 'Mike Davis',
      date: 'Oct 28, 2024',
      readTime: '6 min',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Design',
    },
    {
      title: 'Optimizing Web Performance',
      excerpt: 'A comprehensive guide to making your website faster, including techniques for code splitting, lazy loading, and caching.',
      author: 'Emily Chen',
      date: 'Oct 25, 2024',
      readTime: '7 min',
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Performance',
    },
    {
      title: 'Introduction to Serverless Architecture',
      excerpt: 'Understanding serverless computing and how it can reduce costs while improving scalability for modern applications.',
      author: 'David Wilson',
      date: 'Oct 20, 2024',
      readTime: '9 min',
      image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Backend',
    },
    {
      title: 'State Management in Modern React',
      excerpt: 'Compare different state management solutions including Context API, Redux, Zustand, and Jotai to find the best fit for your project.',
      author: 'Lisa Anderson',
      date: 'Oct 15, 2024',
      readTime: '10 min',
      image: 'https://images.pexels.com/photos/4974914/pexels-photo-4974914.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Development',
    },
  ];

  return (
    <PageTransition>
      <section className="section blog-hero">
        <div className="container">
          <h1 className="section-title">Blog</h1>
          <p className="section-subtitle">
            Insights, tutorials, and updates from our team
          </p>
        </div>
      </section>

      <section className="section blog-section">
        <div className="container">
          <div className="blog-grid">
            {posts.map((post, index) => (
              <motion.article
                key={index}
                className="blog-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="blog-image-wrapper">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="blog-image"
                  />
                  <span className="blog-category">{post.category}</span>
                </div>

                <div className="blog-content">
                  <h3 className="blog-title">{post.title}</h3>
                  <p className="blog-excerpt">{post.excerpt}</p>

                  <div className="blog-meta">
                    <div className="blog-meta-item">
                      <User size={16} />
                      <span>{post.author}</span>
                    </div>
                    <div className="blog-meta-item">
                      <Calendar size={16} />
                      <span>{post.date}</span>
                    </div>
                    <div className="blog-meta-item">
                      <Clock size={16} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <a href="#" className="blog-link">
                    Read More →
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export default Blog;
