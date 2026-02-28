import React from 'react';
import { 
  BarChart3, Users, Briefcase, DollarSign, Clock, 
  Settings, MessageSquare, Bell, MoreHorizontal, CheckCircle2, 
  TrendingUp, ArrowUpRight
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const stats = [
  { label: 'Total Earnings', value: '45,200 ETB', icon: DollarSign, trend: '+12.5%', color: 'text-green-500' },
  { label: 'Active Projects', value: '4', icon: Briefcase, trend: '+2', color: 'text-blue-500' },
  { label: 'Profile Views', value: '1,248', icon: Users, trend: '+15%', color: 'text-purple-500' },
  { label: 'Job Rating', value: '4.95', icon: BarChart3, trend: '+0.05', color: 'text-yellow-500' }
];

const recentProjects = [
  { name: 'Mobile App Development', client: 'Ethio-Tech', budget: '15,000 ETB', status: 'In Progress', deadline: '2 days left' },
  { name: 'Website Redesign', client: 'Coffee Masters', budget: '8,000 ETB', status: 'Completed', deadline: 'Done' },
  { name: 'Graphic Design for Event', client: 'Abyssinia Events', budget: '4,500 ETB', status: 'Under Review', deadline: '3 days left' }
];

export const Dashboard = () => {
  return (
    <div className="min-h-screen bg-muted/20 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold">Freelancer Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, Hana Kebede. Here's what's happening today.</p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline"><Settings className="mr-2" size={18} /> Settings</Button>
            <Button><Briefcase className="mr-2" size={18} /> Find New Projects</Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className={`p-3 rounded-xl bg-muted/50 ${stat.color}`}>
                    <stat.icon size={24} />
                  </div>
                  <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-none">
                    {stat.trend}
                  </Badge>
                </div>
                <div className="mt-4">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Active Projects */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-xl font-bold">Active Projects</CardTitle>
                <Button variant="ghost" size="sm" className="text-primary">View All</Button>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y">
                  {recentProjects.map((project, i) => (
                    <div key={i} className="p-6 flex items-center justify-between hover:bg-muted/30 transition-colors">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <Briefcase className="text-primary" size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold">{project.name}</h4>
                          <div className="flex items-center space-x-3 text-sm text-muted-foreground mt-1">
                            <span>{project.client}</span>
                            <span>•</span>
                            <span>{project.budget}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2 text-right">
                        <Badge variant={project.status === 'Completed' ? 'default' : 'secondary'}>
                          {project.status}
                        </Badge>
                        <p className="text-xs text-muted-foreground flex items-center">
                          <Clock size={12} className="mr-1" /> {project.deadline}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-bold">Earnings Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-end justify-between gap-4 pt-10">
                   {[40, 60, 45, 80, 50, 90, 75, 65, 85, 95, 100, 80].map((h, i) => (
                     <div key={i} className="flex-1 space-y-2 flex flex-col items-center">
                        <div className="w-full bg-primary/10 rounded-t-md relative group">
                          <div 
                            className="bg-primary rounded-t-md transition-all duration-500 w-full" 
                            style={{ height: `${h}%` }}
                          >
                             <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground px-2 py-1 rounded text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                               {h*100} ETB
                             </div>
                          </div>
                        </div>
                        <span className="text-[10px] text-muted-foreground">M{i+1}</span>
                     </div>
                   ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
             <Card className="bg-primary text-primary-foreground border-none">
                <CardContent className="p-8 space-y-4">
                  <h4 className="text-lg font-bold">Upgrade to Premium</h4>
                  <p className="text-sm text-primary-foreground/80 leading-relaxed">
                    Get higher rankings in search results and more job invitations.
                  </p>
                  <Button variant="secondary" className="w-full font-bold">Try for Free</Button>
                </CardContent>
             </Card>

             <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-bold">Announcements</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                      <div>
                        <p className="text-sm font-bold">New Payment System</p>
                        <p className="text-xs text-muted-foreground mt-1">Faster withdrawals with Telebirr integration.</p>
                      </div>
                   </div>
                   <div className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                      <div>
                        <p className="text-sm font-bold">Community Meetup</p>
                        <p className="text-xs text-muted-foreground mt-1">Join us this Sunday in Addis Ababa.</p>
                      </div>
                   </div>
                </CardContent>
             </Card>

             <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-bold">Recent Messages</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                   {[1, 2, 3].map(i => (
                     <div key={i} className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-muted overflow-hidden">
                          <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" />
                        </div>
                        <div className="flex-1 overflow-hidden">
                           <p className="text-sm font-bold">Client Name</p>
                           <p className="text-xs text-muted-foreground truncate">I really like the new designs you sent...</p>
                        </div>
                        <span className="text-[10px] text-muted-foreground">12m</span>
                     </div>
                   ))}
                </CardContent>
             </Card>
          </div>
        </div>
      </div>
    </div>
  );
};