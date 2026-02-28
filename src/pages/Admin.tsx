import React from 'react';
import { 
  LayoutDashboard, Users, Briefcase, 
  BarChart, Settings, Bell, Search, 
  Filter, MoreVertical, ShieldCheck, 
  AlertCircle, ChevronRight
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const adminStats = [
  { label: 'Total Users', value: '12,504', change: '+240 this week', icon: Users },
  { label: 'Total Jobs', value: '4,892', change: '+156 this week', icon: Briefcase },
  { label: 'Platform Revenue', value: '1.2M ETB', change: '+12%', icon: BarChart },
  { label: 'Disputes', value: '12', change: '-4 this week', icon: AlertCircle }
];

export const Admin = () => {
  return (
    <div className="min-h-screen bg-muted/20 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold">Admin Control Center</h1>
            <p className="text-muted-foreground text-sm">Overview of EthioHire platform activity and management.</p>
          </div>
          <div className="flex space-x-3">
             <Button variant="outline"><Bell size={18} className="mr-2" /> Notifications</Button>
             <Button><Settings size={18} className="mr-2" /> Global Settings</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {adminStats.map((stat, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                 <div className="flex justify-between">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                       <stat.icon size={24} />
                    </div>
                    <span className="text-xs text-green-500 font-bold">{stat.change}</span>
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
           <div className="lg:col-span-2">
              <Card>
                 <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-xl font-bold">Recent Job Postings</CardTitle>
                    <div className="flex items-center space-x-2">
                       <div className="relative">
                          <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                          <input type="text" placeholder="Search jobs..." className="pl-8 h-8 text-xs border rounded-md bg-muted/50 focus:outline-none focus:ring-1 focus:ring-primary w-48" />
                       </div>
                       <Button variant="outline" size="sm"><Filter size={14} className="mr-1" /> Filter</Button>
                    </div>
                 </CardHeader>
                 <CardContent className="p-0">
                    <div className="overflow-x-auto">
                       <table className="w-full text-sm">
                          <thead className="bg-muted/50 border-y">
                             <tr className="text-left">
                                <th className="p-4 font-semibold">Job Title</th>
                                <th className="p-4 font-semibold">Client</th>
                                <th className="p-4 font-semibold">Budget</th>
                                <th className="p-4 font-semibold">Status</th>
                                <th className="p-4 font-semibold text-right">Actions</th>
                             </tr>
                          </thead>
                          <tbody className="divide-y">
                             {[
                                { title: 'React Expert Needed', client: 'Alpha Co.', budget: '5k ETB', status: 'Active' },
                                { title: 'Logo Design', client: 'Cafe Addis', budget: '2k ETB', status: 'Pending' },
                                { title: 'Mobile App QA', client: 'Ethio-Soft', budget: '8k ETB', status: 'Review' },
                                { title: 'Python Backend', client: 'Data Systems', budget: '12k ETB', status: 'Active' }
                             ].map((job, i) => (
                                <tr key={i} className="hover:bg-muted/30 transition-colors">
                                   <td className="p-4 font-medium">{job.title}</td>
                                   <td className="p-4">{job.client}</td>
                                   <td className="p-4">{job.budget}</td>
                                   <td className="p-4">
                                      <Badge variant={job.status === 'Active' ? 'default' : 'secondary'}>{job.status}</Badge>
                                   </td>
                                   <td className="p-4 text-right">
                                      <Button variant="ghost" size="icon"><MoreVertical size={16} /></Button>
                                   </td>
                                </tr>
                             ))}
                          </tbody>
                       </table>
                    </div>
                 </CardContent>
              </Card>
           </div>

           <div className="space-y-6">
              <Card>
                 <CardHeader>
                    <CardTitle className="text-xl font-bold">Verification Requests</CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4">
                    {[1, 2, 3].map(i => (
                       <div key={i} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/30 transition-colors">
                          <div className="flex items-center space-x-3">
                             <div className="w-8 h-8 rounded-full bg-muted" />
                             <div>
                                <p className="text-xs font-bold">User FullName</p>
                                <p className="text-[10px] text-muted-foreground">ID Verification</p>
                             </div>
                          </div>
                          <Button size="sm" variant="outline" className="h-7 text-[10px] font-bold">Review</Button>
                       </div>
                    ))}
                    <Button variant="link" className="w-full text-xs text-primary">View all requests <ChevronRight size={14} className="ml-1" /></Button>
                 </CardContent>
              </Card>

              <Card className="bg-destructive/5 border-destructive/20">
                 <CardHeader>
                    <CardTitle className="text-xl font-bold flex items-center text-destructive">
                       <AlertCircle size={20} className="mr-2" /> Pending Disputes
                    </CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4">
                    <p className="text-xs text-muted-foreground">
                       There are 12 open disputes that require your attention to ensure platform trust.
                    </p>
                    <Button variant="destructive" className="w-full">Manage Disputes</Button>
                 </CardContent>
              </Card>

              <Card>
                 <CardHeader>
                    <CardTitle className="text-xl font-bold">Platform Status</CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                       <span className="text-sm">API Services</span>
                       <Badge variant="default" className="bg-green-500 text-white border-none">Online</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                       <span className="text-sm">Payment Gateway</span>
                       <Badge variant="default" className="bg-green-500 text-white border-none">Online</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                       <span className="text-sm">Edge Functions</span>
                       <Badge variant="default" className="bg-green-500 text-white border-none">Online</Badge>
                    </div>
                 </CardContent>
              </Card>
           </div>
        </div>
      </div>
    </div>
  );
};