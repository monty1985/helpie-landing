'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import { 
  Heart, Users, Shield, Clock, MapPin, Sparkles, 
  ChevronDown, ArrowRight, Check, Star, 
  Phone, Calendar, ShoppingBag, MessageCircle,
  Home, Car, Coffee, Book, Smartphone, UserCheck,
  Zap, Award, TrendingUp, ChevronRight, Play
} from 'lucide-react'

// WhatsApp Icon Component
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
)

export default function LandingPage() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      console.log('Email submitted:', email)
      setIsSubmitted(true)
      setTimeout(() => setIsSubmitted(false), 5000)
      setEmail('')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-warm-cream via-white to-warm-beige">
      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/17328957128?text=Hi%20Helpie!%20I%20need%20help%20with%20"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-green-500 text-white rounded-full shadow-2xl hover:bg-green-600 transition-all duration-300 group"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <WhatsAppIcon className="w-6 h-6" />
        <span className="hidden group-hover:inline-block text-sm font-semibold">
          Post Helpout
        </span>
        <motion.div
          className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.a>

      {/* Navigation */}
      <motion.nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrollY > 50 ? 'bg-white/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-width-container section-padding py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-purple rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold gradient-text">Helpie</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/our-story" className="text-gray-600 hover:text-primary-600 transition-colors">
                Our Story
              </Link>
              <Link href="/contact" className="text-gray-600 hover:text-primary-600 transition-colors">
                Contact Us
              </Link>
              <button className="px-6 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                Get Early Access
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section with Visual */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <motion.div 
            className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full opacity-20 blur-3xl"
            animate={{ 
              x: [0, 30, 0],
              y: [0, -30, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-20 right-10 w-96 h-96 bg-accent-peach rounded-full opacity-20 blur-3xl"
            animate={{ 
              x: [0, -30, 0],
              y: [0, 30, 0],
            }}
            transition={{ duration: 25, repeat: Infinity }}
          />
        </div>

        <div className="relative max-width-container section-padding py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full mb-6"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
              >
                <Sparkles className="w-4 h-4 text-primary-600" />
                <span className="text-sm font-medium text-primary-700">Trusted by 10,000+ Families</span>
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="gradient-text">Dignified Care</span>
                <br />
                <span className="text-gray-800">For Every Elder</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 mb-8">
                Connect with verified college students for everyday help. 
                <span className="block mt-2 text-lg font-medium text-primary-600">
                  Affordable • Trusted • Instant
                </span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.a
                  href="https://wa.me/17328957128?text=Hi%20Helpie!%20I%20need%20help%20with%20"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <WhatsAppIcon className="w-6 h-6" />
                  Get Help Now via WhatsApp
                </motion.a>
                <button className="px-8 py-3 bg-white text-gray-800 rounded-full font-semibold border-2 border-gray-200 hover:border-primary-400 transition-all duration-300">
                  Watch Demo
                  <Play className="inline-block w-4 h-4 ml-2" />
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-8 flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>100% Verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span>5 Min Response</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span>4.9/5 Rating</span>
                </div>
              </div>
            </motion.div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-primary-100 via-secondary-50 to-accent-peach rounded-3xl p-8 shadow-2xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 shadow-md">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg mb-3 flex items-center justify-center">
                      <ShoppingBag className="w-6 h-6 text-primary-600" />
                    </div>
                    <h4 className="font-semibold text-sm mb-1">Grocery Help</h4>
                    <p className="text-xs text-gray-500">Weekly shopping</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-md">
                    <div className="w-12 h-12 bg-green-100 rounded-lg mb-3 flex items-center justify-center">
                      <Smartphone className="w-6 h-6 text-green-600" />
                    </div>
                    <h4 className="font-semibold text-sm mb-1">Tech Support</h4>
                    <p className="text-xs text-gray-500">Device help</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-md">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg mb-3 flex items-center justify-center">
                      <Car className="w-6 h-6 text-blue-600" />
                    </div>
                    <h4 className="font-semibold text-sm mb-1">Transportation</h4>
                    <p className="text-xs text-gray-500">Doctor visits</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-md">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg mb-3 flex items-center justify-center">
                      <Coffee className="w-6 h-6 text-purple-600" />
                    </div>
                    <h4 className="font-semibold text-sm mb-1">Companionship</h4>
                    <p className="text-xs text-gray-500">Social visits</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <motion.div
                  className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Heart className="w-6 h-6 text-red-500" />
                </motion.div>
                <motion.div
                  className="absolute -bottom-4 -left-4 bg-white rounded-full p-3 shadow-lg"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                >
                  <Users className="w-6 h-6 text-primary-600" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <Section className="py-12 bg-white">
        <div className="text-center mb-8">
          <p className="text-sm text-gray-500 uppercase tracking-wide">As Featured In</p>
        </div>
        <div className="flex justify-center items-center gap-12 opacity-60 grayscale">
          <div className="text-2xl font-bold text-gray-400">TechCrunch</div>
          <div className="text-2xl font-bold text-gray-400">Forbes</div>
          <div className="text-2xl font-bold text-gray-400">NBC</div>
          <div className="text-2xl font-bold text-gray-400">ABC</div>
          <div className="text-2xl font-bold text-gray-400">WSJ</div>
        </div>
      </Section>

      {/* Visual Stats Section */}
      <Section className="bg-gradient-to-r from-primary-50 to-secondary-50">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          {[
            { value: "10,000+", label: "Families Helped", icon: Heart },
            { value: "500+", label: "Verified Helpers", icon: Shield },
            { value: "&lt; 5 min", label: "Avg Response Time", icon: Clock },
            { value: "4.9/5", label: "Average Rating", icon: Star }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <stat.icon className="w-8 h-8 text-primary-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* How It Works - Visual Process */}
      <Section className="bg-white">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            How <span className="gradient-text">Helpie</span> Works
          </motion.h2>
          <p className="text-xl text-gray-600">Get help in 3 simple steps</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: "1",
              title: "Post Your Need",
              description: "Send a WhatsApp message or use our app to describe what help you need",
              icon: MessageCircle,
              color: "from-green-400 to-green-600"
            },
            {
              step: "2",
              title: "Get Matched",
              description: "Our AI instantly matches you with verified helpers in your area",
              icon: Zap,
              color: "from-primary-400 to-primary-600"
            },
            {
              step: "3",
              title: "Receive Help",
              description: "Your chosen helper arrives to assist with care and respect",
              icon: Heart,
              color: "from-red-400 to-red-600"
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="absolute top-8 left-8 text-6xl font-bold text-gray-100 -z-10">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
              {index < 2 && (
                <ChevronRight className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-gray-300 w-8 h-8" />
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA after How It Works */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://wa.me/17328957128?text=Hi%20Helpie!%20I%20need%20help%20with%20"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 text-white rounded-full font-bold text-lg hover:bg-green-600 transition-all duration-300 shadow-xl hover:shadow-2xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <WhatsAppIcon className="w-7 h-7" />
            Start Your First Request
          </motion.a>
        </motion.div>
      </Section>

      {/* Services Grid with Visuals */}
      <Section>
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Services We <span className="gradient-text">Provide</span>
          </motion.h2>
          <p className="text-xl text-gray-600">Comprehensive support for daily living</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: ShoppingBag, title: 'Grocery Shopping', desc: 'Weekly shopping assistance', popular: true },
            { icon: Smartphone, title: 'Tech Support', desc: 'Phone and computer help' },
            { icon: Car, title: 'Transportation', desc: 'Doctor visits, errands' },
            { icon: Coffee, title: 'Companionship', desc: 'Coffee chats, walks', popular: true },
            { icon: Home, title: 'Home Tasks', desc: 'Light maintenance, organizing' },
            { icon: Book, title: 'Reading & Writing', desc: 'Forms, letters, emails' },
            { icon: UserCheck, title: 'Medical Support', desc: 'Medication reminders' },
            { icon: Heart, title: 'Special Occasions', desc: 'Holiday prep, celebrations' }
          ].map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              {service.popular && (
                <div className="absolute top-2 right-2 px-2 py-1 bg-primary-500 text-white text-xs rounded-full">
                  Popular
                </div>
              )}
              <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <service.icon className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-sm text-gray-600">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Testimonials with Photos */}
      <Section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Real Stories from <span className="gradient-text">Real People</span>
          </motion.h2>
          <p className="text-xl text-gray-600">See how Helpie has transformed lives</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Margaret Chen",
              age: "72",
              location: "San Francisco",
              story: "Helpie has been a blessing. The young student who helps me with groceries is like a granddaughter I never had.",
              rating: 5,
              avatar: "👵"
            },
            {
              name: "Robert Williams",
              age: "68",
              location: "New York",
              story: "After my surgery, Helpie helpers made my recovery so much easier. Professional, caring, and always on time.",
              rating: 5,
              avatar: "👨‍🦳"
            },
            {
              name: "Dorothy Kumar",
              age: "75",
              location: "Chicago",
              story: "The tech support I get through Helpie is amazing. Now I can video call my grandchildren every week!",
              rating: 5,
              avatar: "👵"
            }
          ].map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.location}, Age {testimonial.age}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 italic">&ldquo;{testimonial.story}&rdquo;</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Safety & Trust */}
      <Section className="bg-white">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Shield className="inline-block w-10 h-10 mr-2 text-primary-600" />
            Your Safety is Our <span className="gradient-text">Priority</span>
          </motion.h2>
          <p className="text-xl text-gray-600">Every helper goes through our rigorous verification process</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              {[
                { title: "College ID Verification", desc: "Every helper is a verified college student" },
                { title: "Background Checks", desc: "Comprehensive criminal background screening" },
                { title: "Reference Validation", desc: "Personal references from professors or advisors" },
                { title: "Training Certification", desc: "Mandatory elder care sensitivity training" },
                { title: "Real-time Monitoring", desc: "GPS tracking and check-in system for every visit" },
                { title: "Insurance Coverage", desc: "Full liability insurance for your peace of mind" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{item.title}</h4>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl p-8">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-lg">Trust Score</h4>
                  <Award className="w-6 h-6 text-primary-600" />
                </div>
                <div className="text-5xl font-bold text-primary-600 mb-2">98%</div>
                <p className="text-gray-600">Customer satisfaction rate</p>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Safety Rating</span>
                    <span className="font-semibold">5.0/5.0</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Verified Helpers</span>
                    <span className="font-semibold">100%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Response Time</span>
                    <span className="font-semibold">&lt; 5 min</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Final CTA Section */}
      <Section className="bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-3xl mx-4 lg:mx-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Sparkles className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Experience Dignified Care?
            </h2>
            <p className="text-xl mb-8 opacity-95 max-w-2xl mx-auto">
              Join thousands of families who have discovered a better way to get help. 
              No app download required - just send us a WhatsApp message.
            </p>

            <motion.a
              href="https://wa.me/17328957128?text=Hi%20Helpie!%20I%20need%20help%20with%20"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-primary-600 rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <WhatsAppIcon className="w-7 h-7" />
              Get Started with WhatsApp
            </motion.a>

            <p className="mt-6 text-sm opacity-80">
              Or call us directly at +1 (732) 895-7128
            </p>

            <div className="mt-12 grid grid-cols-3 gap-8 max-w-lg mx-auto">
              <div>
                <div className="text-3xl font-bold">10K+</div>
                <div className="text-sm opacity-80">Happy Families</div>
              </div>
              <div>
                <div className="text-3xl font-bold">500+</div>
                <div className="text-sm opacity-80">Verified Helpers</div>
              </div>
              <div>
                <div className="text-3xl font-bold">24/7</div>
                <div className="text-sm opacity-80">Available</div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 mt-32">
        <div className="max-width-container section-padding">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-8 h-8 text-primary-400" />
                <span className="text-2xl font-bold">Helpie</span>
              </div>
              <p className="text-gray-400">
                Building communities where care and dignity come first.
              </p>
              <div className="mt-4">
                <a
                  href="https://wa.me/17328957128"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/our-story" className="hover:text-white transition-colors">Our Story</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">For Seekers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">For Helpers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Stay Connected</h4>
              <p className="text-gray-400 mb-4">
                Get updates on our launch and exclusive early access offers.
              </p>
              <form onSubmit={handleEmailSubmit} className="space-y-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © 2025 Helpie. All rights reserved.
            </p>
            <div className="flex gap-6 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Reusable Section Component
function Section({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <section className={`py-20 md:py-32 ${className}`}>
      <div className="max-width-container section-padding">
        {children}
      </div>
    </section>
  )
}