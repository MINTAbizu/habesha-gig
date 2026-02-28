import React, { useState } from 'react';
import { Search as SearchIcon, MapPin, Briefcase, Star, Filter, SlidersHorizontal, ChevronDown, CheckCircle2, CreditCard, ShieldCheck, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

const mockFreelancers = [
  {
    id: 1,
    name: "Hana Kebede",
    role: "Senior Full-Stack Developer",
    rating: 4.9,
    reviews: 124,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/7201331c-1797-47e3-ba5d-ff905368c07f/freelancer-1-a2957c09-1772265025184.webp",
    hourlyRate: 2500,
    location: "Addis Ababa, ET",
    skills: ["React", "Node.js", "Python", "PostgreSQL", "AWS"],
    description: "Full-stack developer with 6+ years of experience in building scalable web applications. Expert in React and cloud architecture."
  },
  {
    id: 2,
    name: "Dawit Abebe",
    role: "UI/UX Designer",
    rating: 5.0,
    reviews: 89,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/7201331c-1797-47e3-ba5d-ff905368c07f/freelancer-2-d9a32bdf-1772265025504.webp",
    hourlyRate: 1800,
    location: "Bahir Dar, ET",
    skills: ["Figma", "Web Design", "Branding", "Illustrator", "Animation"],
    description: "Creative designer focused on crafting beautiful, user-centric digital experiences. Helping brands stand out since 2018."
  },
  {
    id: 3,
    name: "Selam Tadesse",
    role: "Content Strategist",
    rating: 4.8,
    reviews: 56,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/7201331c-1797-47e3-ba5d-ff905368c07f/freelancer-3-eef7d255-1772265029796.webp",
    hourlyRate: 1200,
    location: "Addis Ababa, ET",
    skills: ["Copywriting", "SEO", "Marketing Strategy", "Social Media"],
    description: "Results-driven content specialist with a background in journalism. I create stories that sell and engage."
  }
];

export const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);
  const [selectedFreelancer, setSelectedFreelancer] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState('telebirr');

  const handleHireClick = (freelancer: any) => {
    setSelectedFreelancer(freelancer);
    setIsHireModalOpen(true);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.info('Payment integration placeholder: Connecting to payment gateway...');
    setTimeout(() => {
      toast.success(`Successfully hired ${selectedFreelancer.name}! A contract has been created.`);
      setIsHireModalOpen(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Filters - Sidebar */}
          <aside className="w-full md:w-64 space-y-8 hidden md:block">
            <div className="space-y-4">
              <h3 className="font-bold text-lg flex items-center">
                <SlidersHorizontal size={20} className="mr-2" /> Filters
              </h3>
              <div className="h-px bg-border w-full" />
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase text-muted-foreground tracking-wider">Category</h4>
              <div className="space-y-2">
                {['All Categories', 'Programming', 'Design', 'Marketing', 'Writing'].map(cat => (
                  <label key={cat} className="flex items-center space-x-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" />
                    <span className="text-sm group-hover:text-primary transition-colors">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase text-muted-foreground tracking-wider">Budget (ETB/hr)</h4>
              <div className="grid grid-cols-2 gap-2">
                <Input placeholder="Min" className="h-9" />
                <Input placeholder="Max" className="h-9" />
              </div>
            </div>

            <Button className="w-full">Apply Filters</Button>
          </aside>

          {/* Search Results */}
          <main className="flex-1 space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input 
                  placeholder="Search for skills, services, or names..." 
                  className="pl-10 h-12 shadow-sm bg-background"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button size="lg" className="h-12 px-8">Search</Button>
            </div>

            <div className="flex justify-between items-center text-sm">
              <p className="text-muted-foreground"><span className="font-bold text-foreground">148</span> freelancers found</p>
              <div className="flex items-center text-muted-foreground">
                Sort by: <span className="font-semibold text-foreground ml-2 flex items-center cursor-pointer">Best Match <ChevronDown size={16} className="ml-1" /></span>
              </div>
            </div>

            <div className="space-y-4">
              {mockFreelancers.map((freelancer) => (
                <Card key={freelancer.id} className="hover:border-primary/40 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 border-2 border-background shadow-md">
                        <img src={freelancer.image} alt={freelancer.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex flex-col md:flex-row justify-between md:items-start gap-2">
                          <div>
                            <h3 className="text-xl font-bold hover:text-primary transition-colors cursor-pointer">{freelancer.name}</h3>
                            <p className="text-muted-foreground font-medium">{freelancer.role}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-primary">{freelancer.hourlyRate} ETB</p>
                            <p className="text-xs text-muted-foreground">per hour</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-6 text-sm">
                          <div className="flex items-center text-yellow-500 font-bold">
                            <Star size={16} className="fill-current mr-1" /> {freelancer.rating} <span className="text-muted-foreground font-normal ml-1">({freelancer.reviews} reviews)</span>
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <MapPin size={16} className="mr-1" /> {freelancer.location}
                          </div>
                        </div>

                        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
                          {freelancer.description}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-2">
                          {freelancer.skills.map(skill => (
                            <Badge key={skill} variant="secondary" className="bg-primary/5 text-primary border-none">{skill}</Badge>
                          ))}
                        </div>

                        <div className="flex justify-end pt-4 border-t">
                           <Button onClick={() => handleHireClick(freelancer)}>Hire {freelancer.name.split(' ')[0]}</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </main>
        </div>
      </div>

      {/* Hire Modal */}
      {isHireModalOpen && selectedFreelancer && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
           <Card className="w-full max-w-lg overflow-hidden border-none shadow-2xl">
              <div className="p-6 border-b flex justify-between items-center bg-muted/30">
                 <h2 className="text-xl font-bold">Secure Payment & Hire</h2>
                 <button onClick={() => setIsHireModalOpen(false)} className="p-2 hover:bg-muted rounded-full">
                    <X size={20} />
                 </button>
              </div>
              <CardContent className="p-6">
                 <form onSubmit={handlePaymentSubmit} className="space-y-6">
                    <div className="flex items-center space-x-4 p-4 bg-primary/5 rounded-xl border border-primary/20">
                       <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                          <img src={selectedFreelancer.image} alt={selectedFreelancer.image} className="w-full h-full object-cover" />
                       </div>
                       <div>
                          <p className="text-sm font-bold">{selectedFreelancer.name}</p>
                          <p className="text-xs text-muted-foreground">{selectedFreelancer.role}</p>
                       </div>
                    </div>

                    <div className="space-y-3">
                       <p className="text-sm font-bold">Order Summary</p>
                       <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Escrow Amount</span>
                          <span className="font-bold">5,000 ETB</span>
                       </div>
                       <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Platform Fee (10%)</span>
                          <span className="font-bold">500 ETB</span>
                       </div>
                       <div className="h-px bg-border" />
                       <div className="flex justify-between text-lg font-bold text-primary">
                          <span>Total to Pay</span>
                          <span>5,500 ETB</span>
                       </div>
                    </div>

                    <div className="space-y-3">
                       <p className="text-sm font-bold">Select Payment Method</p>
                       <div className="grid grid-cols-2 gap-4">
                          <button 
                             type="button"
                             onClick={() => setPaymentMethod('telebirr')}
                             className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${paymentMethod === 'telebirr' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'}`}
                          >
                             <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-2">
                                <CreditCard className="text-blue-500" size={20} />
                             </div>
                             <span className="text-xs font-bold">Telebirr</span>
                          </button>
                          <button 
                             type="button"
                             onClick={() => setPaymentMethod('bank')}
                             className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${paymentMethod === 'bank' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'}`}
                          >
                             <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center mb-2">
                                <ShieldCheck className="text-green-500" size={20} />
                             </div>
                             <span className="text-xs font-bold">Bank Transfer</span>
                          </button>
                       </div>
                    </div>

                    <div className="p-4 bg-muted/30 rounded-lg text-xs text-muted-foreground flex items-start space-x-3">
                       <ShieldCheck className="text-primary shrink-0" size={16} />
                       <p>Your funds will be held in escrow and only released when you approve the freelancer's work.</p>
                    </div>

                    <Button type="submit" className="w-full h-14 text-lg font-bold">Complete Payment & Start Project</Button>
                 </form>
              </CardContent>
           </Card>
        </div>
      )}
    </div>
  );
};