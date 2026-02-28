import React from 'react';
import { Camera, MapPin, Globe, Twitter, Linkedin, Github, Edit2, Star, CheckCircle2 } from 'lucide-react';
import { Card, Badge } from '../components/ui/card';
import { Button } from '../components/ui/button';

export function ProfilePage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4">
        
        {/* Profile Header */}
        <Card className="p-8 mb-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-emerald-600 to-blue-600" />
          <div className="relative z-10 pt-16 flex flex-col md:flex-row items-end gap-6">
            <div className="relative group">
              <div className="w-32 h-32 rounded-3xl border-4 border-white dark:border-slate-900 bg-white overflow-hidden shadow-lg">
                <img src="https://i.pravatar.cc/300?u=habesha" alt="Profile" />
              </div>
              <button className="absolute bottom-2 right-2 p-2 bg-emerald-600 text-white rounded-lg shadow-lg hover:scale-105 transition-transform">
                <Camera size={16} />
              </button>
            </div>
            
            <div className="flex-1 pb-2">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-3xl font-bold dark:text-white">Selamawit Tadesse</h1>
                <CheckCircle2 className="text-emerald-500" size={20} />
              </div>
              <p className="text-slate-500 font-medium mb-3">Senior UI/UX Designer & Product Strategist</p>
              <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1.5"><MapPin size={16} /> Addis Ababa, Ethiopia</span>
                <span className="flex items-center gap-1.5"><Globe size={16} /> Available for remote work</span>
              </div>
            </div>

            <div className="flex gap-3 pb-2 w-full md:w-auto">
              <Button variant="outline" className="flex-1 md:flex-none">Share Profile</Button>
              <Button className="flex-1 md:flex-none">Edit Profile <Edit2 size={16} className="ml-2" /></Button>
            </div>
          </div>
        </Card>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-8">
            <Card className="p-6">
              <h3 className="font-bold mb-6 dark:text-white">Professional Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Job Success</span>
                  <span className="font-bold text-emerald-600">98%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[98%]" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-6 dark:text-white">Social Presence</h3>
              <div className="space-y-3">
                <a href="#" className="flex items-center gap-3 text-slate-600 dark:text-slate-400 hover:text-emerald-600 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center"><Github size={16} /></div>
                  github.com/selam
                </a>
              </div>
            </Card>
          </div>

          <div className="md:col-span-2 space-y-8">
            <Card className="p-8">
              <h3 className="text-xl font-bold mb-4 dark:text-white">About Me</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                I am a passionate Product Designer based in Addis Ababa with over 6 years of experience in crafting digital experiences that are not only beautiful but also solve real problems.
              </p>
            </Card>

            <Card className="p-8">
              <h3 className="text-xl font-bold mb-6 dark:text-white">Skills & Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {['User Experience', 'User Interface', 'Prototyping', 'Figma', 'React', 'Tailwind CSS'].map(skill => (
                  <span key={skill} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        </div>

      </div>
    </div>
  );
}