'use client'

import { motion } from 'framer-motion'
import { Heart, Users, Target, Award, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function OurStoryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-warm-cream via-white to-warm-beige">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md shadow-sm fixed top-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-purple rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold gradient-text">Helpie</span>
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-gray-600 hover:text-primary-600 transition-colors">Home</Link>
              <Link href="/our-story" className="text-primary-600 font-semibold">Our Story</Link>
              <Link href="/contact" className="text-gray-600 hover:text-primary-600 transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Our Story</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Born from personal experience and driven by the belief that everyone deserves dignified care
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold mb-6">It Started With a Simple Question</h2>
              <p className="text-lg text-gray-600 mb-4">
                &ldquo;Why is it so hard for elderly people to get simple, everyday help?&rdquo;
              </p>
              <p className="text-gray-600 mb-4">
                Our founder watched their grandmother struggle with basic tasks - grocery shopping, 
                technology help, or just needing company. The existing options were either too expensive, 
                too complex, or treated seniors like a burden rather than valued community members.
              </p>
              <p className="text-gray-600">
                Meanwhile, college students in the neighborhood were looking for meaningful ways to 
                contribute and earn. The solution seemed obvious - connect these two groups with care 
                and dignity at the center.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-3xl p-8"
            >
              <div className="aspect-square bg-white/50 rounded-2xl flex items-center justify-center">
                <Heart className="w-32 h-32 text-primary-500" />
              </div>
            </motion.div>
          </div>

          {/* Mission & Values */}
          <div className="mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-center mb-12"
            >
              Our Mission & Values
            </motion.h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Heart,
                  title: "Dignity First",
                  description: "Every interaction should preserve and enhance the dignity of those we serve"
                },
                {
                  icon: Users,
                  title: "Community Building",
                  description: "We're not just a service - we're building intergenerational connections"
                },
                {
                  icon: Target,
                  title: "Accessibility",
                  description: "Simple, affordable help should be available to everyone who needs it"
                }
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 text-center shadow-lg"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-center mb-12"
            >
              Our Journey
            </motion.h2>
            <div className="space-y-8">
              {[
                { year: "2024", event: "Idea conceived after personal experiences with elderly care" },
                { year: "Early 2025", event: "Pilot program launched with local colleges" },
                { year: "Mid 2025", event: "Expanded to 5 cities with 1000+ successful matches" },
                { year: "Future", event: "Building the largest community care network in the country" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-8"
                >
                  <div className="w-24 text-right font-bold text-primary-600">{item.year}</div>
                  <div className="w-4 h-4 bg-primary-500 rounded-full"></div>
                  <div className="flex-1 bg-white p-6 rounded-xl shadow-md">
                    <p className="text-gray-700">{item.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center bg-gradient-to-r from-primary-50 to-secondary-50 rounded-3xl p-12"
          >
            <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
            <p className="text-xl text-gray-600 mb-8">
              Together, we can redefine what community care looks like
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-300"
            >
              Get Started Today
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}