import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Share2, BookOpen, User } from 'lucide-react';
import { blogPosts } from '../data/blog';

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="py-16 bg-white">
        <div className="container-custom section-padding">
          <div className="text-center">
            <h2 className="text-3xl font-poppins font-bold text-slate-800 mb-4">
              Article Not Found
            </h2>
            <p className="text-slate-600 mb-6">
              The article you're looking for doesn't exist.
            </p>
            <Link to="/blog" className="btn-primary inline-block">
              View All Articles
            </Link>
          </div>
        </div>
      </section>
    );
  }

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

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary-1000 to-primary-800">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <Link
                to="/blog"
                className="inline-flex items-center space-x-2 text-primary-200 hover:text-white transition-colors duration-300"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Blog</span>
              </Link>
            </motion.div>
            <motion.h1
              variants={itemVariants}
              className="text-3xl md:text-4xl font-poppins font-bold text-white"
            >
              {post.title}
            </motion.h1>
            <motion.div
              variants={itemVariants}
              className="flex items-center space-x-4 mt-4 text-primary-200"
            >
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center space-x-1">
                <User className="w-4 h-4" />
                <span>Mehta Packers & Movers</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>5 min read</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 bg-white">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            {/* Featured Image */}
            <motion.div variants={itemVariants} className="mb-8">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-96 object-cover"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-medium text-primary-1000">
                    {post.category}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Article Body */}
            <motion.div
              variants={itemVariants}
              className="prose prose-lg max-w-none"
            >
              <p className="text-slate-600 leading-relaxed text-lg mb-6">
                {post.excerpt}
              </p>

              <div className="space-y-6">
                <h2 className="text-2xl font-poppins font-bold text-slate-800">
                  Why Proper Packing is Essential
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  Proper packing is the foundation of a successful move. When items are packed correctly, 
                  they are protected from damage during transit. This is especially important for fragile 
                  items like glassware, electronics, and artwork. Our professional packers use high-quality 
                  materials and proven techniques to ensure your belongings arrive safely at your new home.
                </p>

                <h2 className="text-2xl font-poppins font-bold text-slate-800">
                  Essential Packing Materials
                </h2>
                <ul className="space-y-2 text-slate-600">
                  <li>• Strong cardboard boxes in various sizes</li>
                  <li>• Bubble wrap for fragile items</li>
                  <li>• Packing paper or newspaper</li>
                  <li>• Packing tape and dispenser</li>
                  <li>• Markers for labeling</li>
                  <li>• Scissors or box cutter</li>
                  <li>• Plastic bags for small parts</li>
                </ul>

                <h2 className="text-2xl font-poppins font-bold text-slate-800">
                  Room-by-Room Packing Guide
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  Start with rooms you use less frequently, like guest rooms or storage areas. Pack one room 
                  at a time, and label each box clearly with its contents and the room it belongs to. This 
                  makes unpacking much easier and more organized.
                </p>

                <h2 className="text-2xl font-poppins font-bold text-slate-800">
                  Tips for a Stress-Free Move
                </h2>
                <ol className="space-y-2 text-slate-600">
                  <li>1. Start packing early - at least 6-8 weeks before your move</li>
                  <li>2. Create an inventory list of all your belongings</li>
                  <li>3. Pack essentials separately for easy access</li>
                  <li>4. Label all boxes clearly</li>
                  <li>5. Take photos of electronics before disconnecting</li>
                  <li>6. Keep important documents with you</li>
                  <li>7. Prepare an essentials box for the first night</li>
                  <li>8. Confirm all details with your movers</li>
                  <li>9. Take meter readings before leaving</li>
                  <li>10. Do a final walkthrough before locking up</li>
                </ol>

                <h2 className="text-2xl font-poppins font-bold text-slate-800">
                  Conclusion
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  Moving doesn't have to be stressful. With proper planning, organization, and the right 
                  packing techniques, you can ensure a smooth and successful move. At Mehta Packers & Movers, 
                  we're here to help you every step of the way. Contact us today for a free quote and let us 
                  make your move hassle-free.
                </p>
              </div>
            </motion.div>

            {/* Share and Tags */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row justify-between items-center mt-8 pt-8 border-t border-slate-200"
            >
              <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                <span className="text-slate-600">Share:</span>
                <motion.button
                  className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center hover:bg-primary-1000 hover:text-white transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Share2 className="w-5 h-5" />
                </motion.button>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-slate-600">Tags:</span>
                <div className="flex flex-wrap gap-2">
                  {['Packing', 'Moving', 'Tips', post.category].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <motion.h2
              variants={itemVariants}
              className="text-2xl font-poppins font-bold text-slate-800 mb-6 text-center"
            >
              Related Articles
            </motion.h2>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {blogPosts
                .filter((p) => p.id !== post.id)
                .slice(0, 2)
                .map((relatedPost) => (
                  <motion.div
                    key={relatedPost.id}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02, translateY: -5 }}
                    className="card"
                  >
                    <Link to={`/blog/${relatedPost.slug}`} className="block">
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 text-sm text-slate-500 mb-2">
                            <Calendar className="w-4 h-4" />
                            <span>{relatedPost.date}</span>
                          </div>
                          <h3 className="text-lg font-poppins font-semibold text-slate-800 mb-2 line-clamp-2">
                            {relatedPost.title}
                          </h3>
                          <p className="text-slate-600 text-sm line-clamp-2">{relatedPost.excerpt}</p>
                          <div className="flex items-center text-primary-1000 font-medium text-sm mt-4">
                            <span>Read More</span>
                            <motion.span
                              className="ml-2"
                              animate={{ x: [0, 5, 0] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                            >
                              →
                            </motion.span>
                          </div>
                        </div>
                        <div className="w-32 h-24 flex-shrink-0">
                          <img
                            src={relatedPost.image}
                            alt={relatedPost.title}
                            className="w-full h-full object-cover rounded-xl"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-white">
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
              Subscribe for More Tips
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-slate-600 mb-6"
            >
              Get the latest moving tips and guides delivered to your inbox.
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
              Ready to Move?
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg"
            >
              Contact us today for a free quote and let us make your move stress-free.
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
