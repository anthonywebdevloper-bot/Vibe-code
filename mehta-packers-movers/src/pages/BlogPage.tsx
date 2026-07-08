import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogPosts } from '../data/blog';
import { Calendar, Clock, ArrowRight, BookOpen, Search } from 'lucide-react';

export default function BlogPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const categories = ['All', 'Packing Tips', 'Moving Guide', 'House Shifting', 'Office Relocation', 'Car Transport'];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary-1000 to-primary-800">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.p
              variants={itemVariants}
              className="text-primary-200 font-semibold text-sm uppercase tracking-wider"
            >
              Our Blog
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="text-3xl md:text-5xl font-poppins font-bold text-white mt-2"
            >
              Moving Tips & Guides
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg max-w-3xl mx-auto"
            >
              Stay informed with our latest articles on packing, moving, and relocation. 
              Get expert tips and advice for a stress-free move.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Search and Categories */}
      <section className="py-16 bg-white">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12"
          >
            {/* Search */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-2"
            >
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="w-5 h-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search articles..."
                  className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300"
                />
              </div>
            </motion.div>

            {/* Categories */}
            <motion.div
              variants={itemVariants}
              className="space-y-4"
            >
              <h3 className="font-semibold text-slate-800 mb-4">Categories</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <motion.button
                    key={category}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      category === 'All'
                        ? 'bg-primary-1000 text-white shadow-lg'
                        : 'bg-slate-100 text-slate-600 hover:bg-primary-50 hover:text-primary-1000'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {category}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.p
              variants={itemVariants}
              className="text-primary-1000 font-semibold text-sm uppercase tracking-wider"
            >
              Featured
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-poppins font-bold text-slate-800 mt-2"
            >
              Featured Article
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="relative">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="w-full h-80 object-cover"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-xs font-medium text-primary-1000">
                    {blogPosts[0].category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center space-x-4 text-sm text-slate-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{blogPosts[0].date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>5 min read</span>
                  </div>
                </div>
                <h2 className="text-2xl md:text-3xl font-poppins font-bold text-slate-800 mb-4">
                  {blogPosts[0].title}
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {blogPosts[0].excerpt}
                </p>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to={`/blog/${blogPosts[0].slug}`}
                    className="inline-flex items-center space-x-2 text-primary-1000 font-semibold"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="py-16 bg-white">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.p
              variants={itemVariants}
              className="text-primary-1000 font-semibold text-sm uppercase tracking-wider"
            >
              Latest
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-poppins font-bold text-slate-800 mt-2"
            >
              Latest Articles
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {blogPosts.slice(1).map((post, index) => (
              <motion.div
                key={post.id}
                variants={itemVariants}
                whileHover={{ scale: 1.03, translateY: -5 }}
                className="card group"
              >
                <Link to={`/blog/${post.slug}`} className="block">
                  <div className="relative rounded-xl overflow-hidden mb-4">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-xs font-medium text-primary-1000">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-slate-500 mb-3">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>3 min read</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-poppins font-semibold text-slate-800 mb-2 group-hover:text-primary-1000 transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center text-primary-1000 font-medium text-sm">
                    <span>Read More</span>
                    <motion.span
                      className="ml-2"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <motion.div
              variants={itemVariants}
              className="w-16 h-16 bg-primary-1000 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <BookOpen className="w-8 h-8 text-white" />
            </motion.div>
            <motion.h2
              variants={itemVariants}
              className="text-2xl font-poppins font-bold text-slate-800 mb-4"
            >
              Subscribe to Our Newsletter
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-slate-600 mb-6"
            >
              Get the latest moving tips, special offers, and industry news delivered to your inbox.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300"
              />
              <motion.button
                className="btn-primary whitespace-nowrap"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Subscribe
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary-1000 to-primary-800">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl font-poppins font-bold text-white"
            >
              Need Help with Your Move?
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg"
            >
              Contact us today for expert advice and a free quote.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="mt-8"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/quote" className="btn-secondary inline-block">
                  Get Free Quote
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
