import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, CheckCircle2, Globe, Shield, Zap, TrendingUp, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { Link } from 'react-router-dom';

const categories = [
  "Software Development", "Graphic Design", "Digital Marketing", 
  "Writing & Translation", "Video Editing", "Accounting & Finance",
  "Customer Support", "Data Entry"
];

const featuredFreelancers = [
  {
    name: "Hana Kebede",
    role: "Senior Full-Stack Developer",
    rating: 4.9,
    reviews: 124,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/7201331c-1797-47e3-ba5d-ff905368c07f/freelancer-1-a2957c09-1772265025184.webp",
    skills: ["React", "Node.js", "Python"]
  },
  {
    name: "Dawit Abebe",
    role: "UI/UX Designer",
    rating: 5.0,
    reviews: 89,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/7201331c-1797-47e3-ba5d-ff905368c07f/freelancer-2-d9a32bdf-1772265025504.webp",
    skills: ["Figma", "Web Design", "Branding"]
  },
  {
    name: "Selam Tadesse",
    role: "Content Strategist",
    rating: 4.8,
    reviews: 56,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/7201331c-1797-47e3-ba5d-ff905368c07f/freelancer-3-eef7d255-1772265029796.webp",
    skills: ["Copywriting", "SEO", "Marketing"]
  }
];

export const Landing = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_45%_at_50%_50%,rgba(59,130,246,0.1)_0%,transparent_100%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <Badge variant="secondary" className="px-4 py-1.5 text-sm">
                Ethiopia's #1 Freelance Network
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight">
                Hire the best <span className="text-primary">Ethiopian</span> talent.
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                EthioHire connects world-class Ethiopian professionals with global companies. 
                Grow your business with experts in every field.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-14 px-8 text-lg font-semibold shadow-lg shadow-primary/20">
                  Find a Professional <ArrowRight className="ml-2" />
                </Button>
                <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-semibold">
                  Post a Job
                </Button>
              </div>
              <div className="flex items-center space-x-6 pt-4 text-sm text-muted-foreground">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i}`} alt="Avatar" />
                    </div>
                  ))}
                </div>
                <p><span className="font-bold text-foreground">2,500+</span> freelancers already joined</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-border bg-muted">
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/7201331c-1797-47e3-ba5d-ff905368c07f/hero-image-ba3b55b1-1772265025591.webp" 
                  alt="Ethiopian Professionals" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-background p-6 rounded-2xl shadow-xl border border-border max-w-xs animate-bounce-slow">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-green-500/10 rounded-full">
                    <TrendingUp className="text-green-600" size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Active Projects</p>
                    <p className="text-2xl font-bold">1,482+</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 border-y bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-[0.2em] mb-12">Trusted by startups and enterprises</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 grayscale opacity-50">
            {['Safaricom', 'Telebirr', 'Dashen Bank', 'Ride', 'Zayride', 'Abyssinia'].map((name) => (
              <div key={name} className="flex items-center justify-center font-bold text-2xl italic tracking-tighter">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24" id="categories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-5xl font-bold">Explore Marketplace</h2>
              <p className="text-muted-foreground text-lg">Browse by category to find the perfect expert for your project.</p>
            </div>
            <Button variant="ghost" className="text-primary font-bold">
              See All Categories <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <Card key={i} className="group hover:border-primary/50 transition-all cursor-pointer">
                <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <Zap className="text-muted-foreground group-hover:text-primary transition-colors" size={28} />
                  </div>
                  <h3 className="font-bold text-lg">{cat}</h3>
                  <p className="text-sm text-muted-foreground">150+ Freelancers</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="grid grid-cols-2 gap-4">
               {[
                 { icon: Globe, title: "Global Reach", desc: "Work with talent from all over Ethiopia." },
                 { icon: Shield, title: "Secure Payments", desc: "Escrow system protects every transaction." },
                 { icon: Zap, title: "Fast Delivery", desc: "Get quality results in record time." },
                 { icon: Users, title: "Top 1%", desc: "Only the highest rated freelancers." }
               ].map((feat, i) => (
                 <Card key={i} className="p-6 space-y-4 border-none shadow-sm">
                    <div className="p-3 bg-primary/10 rounded-xl w-fit">
                      <feat.icon className="text-primary" size={24} />
                    </div>
                    <h4 className="font-bold">{feat.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feat.desc}</p>
                 </Card>
               ))}
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl font-bold">Why EthioHire?</h2>
              <p className="text-lg text-muted-foreground">
                We bridge the gap between Ethiopian talent and the global market. 
                Our platform is designed for efficiency, trust, and growth.
              </p>
              <ul className="space-y-4">
                {[
                  "Verified professional profiles",
                  "Simplified hiring process",
                  "24/7 dedicated support team",
                  "Low service fees compared to Fiverr/Upwork"
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3">
                    <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="h-14 px-8 mt-4">Learn More About Us</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Freelancers */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold">Meet Top Talent</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Get to know the experts who are redefining the digital landscape in Ethiopia.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredFreelancers.map((freelancer, i) => (
              <Card key={i} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-square bg-muted">
                  <img src={freelancer.image} alt={freelancer.name} className="w-full h-full object-cover" />
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold">{freelancer.name}</h3>
                      <p className="text-sm text-muted-foreground">{freelancer.role}</p>
                    </div>
                    <div className="flex items-center text-yellow-500 font-bold text-sm">
                      <Star size={16} className="fill-current mr-1" /> {freelancer.rating}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {freelancer.skills.map(skill => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full">View Profile</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto bg-primary rounded-3xl p-12 lg:p-20 relative overflow-hidden text-center text-primary-foreground">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl lg:text-6xl font-bold">Ready to start your next big project?</h2>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Join thousands of businesses and freelancers on EthioHire today. 
              The future of work is here.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" variant="secondary" className="h-14 px-10 text-lg font-bold">Join as a Freelancer</Button>
              <Button size="lg" className="h-14 px-10 text-lg font-bold bg-white text-primary hover:bg-white/90">Hire Talent Now</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};