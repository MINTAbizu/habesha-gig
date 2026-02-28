import React, { useState } from 'react';
import { Search, MapPin, Briefcase, Clock, ChevronRight, Star } from 'lucide-react';
import { Card, Badge } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { cn } from '../lib/utils';

const JOBS = [
  { id: 1, title: 'Mobile App Developer (Flutter)', client: 'SafariCom Ethiopia', budget: '60,000 - 90,000 ETB', type: 'Fixed Price', posted: '2 hours ago', level: 'Intermediate', location: 'Addis Ababa' },
  { id: 2, title: 'UI Designer for Healthcare App', client: 'Bethzatha Hospital', budget: '45,000 ETB', type: 'Fixed Price', posted: '5 hours ago', level: 'Expert', location: 'Remote' },
  { id: 3, title: 'Python/Django Backend Dev', client: 'EthioTelecom', budget: '400 ETB/hr', type: 'Hourly', posted: '1 day ago', level: 'Intermediate', location: 'Addis Ababa' },
  { id: 4, title: 'Graphic Designer for Social Media', client: 'Kuriftu Resort', budget: '15,000 ETB', type: 'Fixed Price', posted: '3 days ago', level: 'Entry', location: 'Remote' },
  { id: 5, title: 'Full Stack Engineer (MERN)', client: 'EagleLion System', budget: '120,000 ETB', type: 'Fixed Price', posted: '1 week ago', level: 'Expert', location: 'Hybrid' },
];

export function JobsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <aside className="w-full md:w-64 space-y-8 shrink-0">
            <div>
              <h3 className="font-bold mb-4 dark:text-white">Category</h3>
              <div className="space-y-2">
                {['All Categories', 'Web Dev', 'Mobile Dev', 'Design', 'Writing', 'Marketing'].map(cat => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
                    <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-emerald-600">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4 dark:text-white">Job Type</h3>
              <div className="space-y-2">
                {['Fixed Price', 'Hourly'].map(type => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="rounded border-slate-300 text-emerald-600" />
                    <span className="text-sm text-slate-600 dark:text-slate-400">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            <Card className="p-4 bg-emerald-600 text-white">
              <h4 className="font-bold mb-2">Job Alerts</h4>
              <p className="text-xs text-emerald-100 mb-4">Get notified when new jobs match your skills.</p>
              <Button size="sm" className="w-full bg-white text-emerald-600 hover:bg-emerald-50">Set Alert</Button>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="mb-8 flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Search jobs, skills, or companies..."
                  className="w-full h-12 pl-12 pr-4 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button className="h-12 px-8">Search</Button>
            </div>

            <div className="space-y-4">
              {JOBS.map(job => (
                <Card key={job.id} className="p-6 hover:border-emerald-500 transition-all cursor-pointer group">
                  <div className="flex flex-col md:flex-row justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Badge variant="info">{job.type}</Badge>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Clock size={12} /> {job.posted}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold group-hover:text-emerald-600 transition-colors dark:text-white">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
                        <span className="flex items-center gap-1.5"><Briefcase size={16} /> {job.client}</span>
                        <span className="flex items-center gap-1.5"><MapPin size={16} /> {job.location}</span>
                        <span className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">{job.budget}</span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 max-w-2xl">
                        We are looking for a highly skilled professional to join our team for a long-term collaboration. The ideal candidate should have experience with modern stacks and a proven track record of delivering high-quality work.
                      </p>
                    </div>
                    <div className="flex md:flex-col justify-between items-end shrink-0">
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star size={16} fill="currentColor" />
                        <span className="text-sm font-bold">4.8</span>
                      </div>
                      <Button variant="outline" className="h-10 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600">
                        Details <ChevronRight size={16} className="ml-1" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}