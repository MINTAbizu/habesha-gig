import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, CheckCircle2, Star, Briefcase, Globe } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, Badge } from '../components/ui/card';

const CATEGORIES = [
  { name: 'Software Development', jobs: '1.2k+', icon: '💻' },
  { name: 'Graphic Design', jobs: '850+', icon: '🎨' },
  { name: 'Digital Marketing', jobs: '640+', icon: '📈' },
  { name: 'Writing & Translation', jobs: '430+', icon: '✍️' },
  { name: 'Video Editing', jobs: '210+', icon: '🎬' },
  { name: 'Admin Support', jobs: '520+', icon: '📁' },
];

const FEATURED_JOBS = [
  {
    title: 'Senior React Developer',
    company: 'TechEthio Solutions',
    type: 'Full-time',
    salary: '35,000 - 50,000 ETB',
    location: 'Addis Ababa (Remote)',
    tags: ['React', 'TypeScript', 'Node.js'],
  },
  {
    title: 'UX/UI Designer for Fintech App',
    company: 'Zemen Bank',
    type: 'Project-based',
    salary: '45,000 ETB',
    location: 'Hybrid',
    tags: ['Figma', 'Product Design'],
  },
  {
    title: 'Content Strategist (Amharic/English)',
    company: 'Global Impact NGO',
    type: 'Part-time',
    salary: '20,000 ETB',
    location: 'Remote',
    tags: ['Writing', 'SEO', 'Amharic'],
  }
];

export function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/7201331c-1797-47e3-ba5d-ff905368c07f/abstract-pattern-eaf2db61-1772264697321.webp')] bg-cover bg-center opacity-5 dark:opacity-10" />
        <div className="absolute inset-0 -z-20 bg-emerald-50/50 dark:bg-slate-950" />
        
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="success" className="mb-4 py-1 px-4 text-sm bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                #1 Freelance Platform in Ethiopia 🇪🇹
              </Badge>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.1] mb-6">
                Connecting Ethiopian <span className="text-emerald-600">Talent</span> to the World.
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-xl leading-relaxed">
                The most trusted marketplace for hiring the best Ethiopian freelancers and remote teams. Empowering local talent with global opportunities.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    type="text"
                    placeholder="Search for 'React Developer'..."
                    className="w-full h-14 pl-12 pr-4 rounded-2xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  />
                </div>
                <Button size="lg" className="h-14 px-10">Get Started</Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white dark:border-slate-950 bg-slate-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                    </div>
                  ))}
                  <div className="w-12 h-12 rounded-full border-4 border-white dark:border-slate-950 bg-emerald-600 flex items-center justify-center text-white text-xs font-bold">
                    +2k
                  </div>
                </div>
                <div className="text-sm">
                  <p className="font-bold dark:text-white">Join 15,000+ Professionals</p>
                  <p className="text-slate-500">Working remotely across Ethiopia</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-[8px] border-white dark:border-slate-800">
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/7201331c-1797-47e3-ba5d-ff905368c07f/hero-bg-bcaa5641-1772264696899.webp" 
                  alt="Modern Freelancing in Addis" 
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              {/* Floating UI Elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -top-6 -right-6 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-xl z-20 border border-slate-100 dark:border-slate-800"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                    <Star className="text-amber-500 fill-amber-500" size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Top Rated</p>
                    <p className="font-bold dark:text-white">4.9/5 Average</p>
                  </div>
                </div>
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5, delay: 1 }}
                className="absolute -bottom-10 -left-10 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xl z-20 border border-slate-100 dark:border-slate-800 max-w-[200px]"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold dark:text-white">Secure Payments</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[85%]" />
                  </div>
                  <p className="text-[10px] text-slate-500">Chapa & Telebirr Integrated</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Active Jobs', val: '2,400+' },
            { label: 'Freelancers', val: '15,000+' },
            { label: 'Paid Out', val: '25M+ ETB' },
            { label: 'Cities Covered', val: '12+' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{stat.val}</p>
              <p className="text-slate-500 text-sm uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-4 dark:text-white">Browse by Category</h2>
              <p className="text-slate-600 dark:text-slate-400">Discover jobs across every tech and creative sector.</p>
            </div>
            <Button variant="outline" className="hidden sm:flex group">
              View All <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
              >
                <Card className="p-8 hover:border-emerald-500 transition-colors">
                  <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                    {cat.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2 dark:text-white">{cat.name}</h3>
                  <p className="text-slate-500">{cat.jobs} Open Positions</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-emerald-900 rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/7201331c-1797-47e3-ba5d-ff905368c07f/community-image-0b8d1a94-1772264697859.webp" 
                alt="Community" 
                className="w-full h-full object-cover mix-blend-overlay opacity-60"
              />
            </div>
            <div className="relative z-10 max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                For the ambitious, the dreamers, and the builders.
              </h2>
              <p className="text-emerald-100 text-lg mb-12 opacity-90">
                EthioHire isn't just a marketplace. It's an ecosystem designed to help Ethiopian professionals scale their careers and local businesses find global-standard expertise.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1 p-1 bg-emerald-500 rounded-full text-white">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Global Reach</h4>
                    <p className="text-sm text-emerald-100/70">Access clients from US, Europe, and Middle East.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 p-1 bg-emerald-500 rounded-full text-white">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Skill Training</h4>
                    <p className="text-sm text-emerald-100/70">Workshops to help you land high-paying remote roles.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <Button size="lg" className="bg-white text-emerald-900 hover:bg-emerald-50">Join the Community</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 dark:text-white">Featured Opportunities</h2>
            <p className="text-slate-600 dark:text-slate-400">The most exciting roles currently available in the marketplace.</p>
          </div>

          <div className="grid gap-6">
            {FEATURED_JOBS.map((job, idx) => (
              <Card key={idx} className="p-6 md:p-8 hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex gap-6">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center shrink-0">
                      <Briefcase className="text-slate-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1 dark:text-white">{job.title}</h3>
                      <p className="text-emerald-600 font-medium mb-3">{job.company}</p>
                      <div className="flex flex-wrap gap-2">
                        {job.tags.map(tag => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col md:items-end gap-4 shrink-0">
                    <div className="text-right">
                      <p className="font-bold text-lg dark:text-white">{job.salary}</p>
                      <p className="text-sm text-slate-500">{job.location}</p>
                    </div>
                    <Button variant="outline">Apply Now</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Button variant="ghost" size="lg" className="text-emerald-600">
              Browse All Jobs <ArrowRight className="ml-2" size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                  E
                </div>
                <span className="font-bold text-xl tracking-tight text-white">
                  Ethio<span className="text-emerald-600">Hire</span>
                </span>
              </Link>
              <p className="max-w-sm text-slate-400 mb-8">
                Building the future of work in Ethiopia. We connect the country's most talented professionals with the world's most innovative companies.
              </p>
              <div className="flex gap-4">
                {/* Social Icons Placeholder */}
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-600 cursor-pointer transition-colors" />
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">For Freelancers</h4>
              <ul className="space-y-4 text-sm">
                <li><Link to="#" className="hover:text-emerald-500">Find Work</Link></li>
                <li><Link to="#" className="hover:text-emerald-500">Create Profile</Link></li>
                <li><Link to="#" className="hover:text-emerald-500">Learning Hub</Link></li>
                <li><Link to="#" className="hover:text-emerald-500">Freelance Forum</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">For Clients</h4>
              <ul className="space-y-4 text-sm">
                <li><Link to="#" className="hover:text-emerald-500">Post a Job</Link></li>
                <li><Link to="#" className="hover:text-emerald-500">Find Talent</Link></li>
                <li><Link to="#" className="hover:text-emerald-500">Enterprise Solutions</Link></li>
                <li><Link to="#" className="hover:text-emerald-500">Project Management</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-sm">
                <li><Link to="#" className="hover:text-emerald-500">Help Center</Link></li>
                <li><Link to="#" className="hover:text-emerald-500">Terms of Service</Link></li>
                <li><Link to="#" className="hover:text-emerald-500">Privacy Policy</Link></li>
                <li><Link to="#" className="hover:text-emerald-500">Contact Us</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 uppercase tracking-widest">
            <p>© 2025 ETHIOHIRE. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <span>MADE IN ADDIS ABABA</span>
              <div className="flex items-center gap-2">
                <Globe size={14} />
                <span>ENGLISH (EN)</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}