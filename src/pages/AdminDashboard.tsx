import React from 'react';
import { 
  Users, 
  Briefcase, 
  ShieldCheck, 
  AlertCircle, 
  Search,
  Check,
  X,
  Eye
} from 'lucide-react';
import { Card, Badge } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { cn } from '../lib/utils';

export function AdminDashboard() {
  const stats = [
    { label: 'Total Users', value: '15,420', trend: '+12%', icon: Users },
    { label: 'Pending Jobs', value: '142', trend: '-5%', icon: Briefcase },
    { label: 'Verified Talents', value: '4,850', trend: '+18%', icon: ShieldCheck },
    { label: 'Reported Issues', value: '12', trend: '+2', icon: AlertCircle },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold dark:text-white">Admin Control Center</h1>
            <p className="text-slate-500">Overview of the EthioHire ecosystem performance.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">Export Report</Button>
            <Button>Site Settings</Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <Card key={i} className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-lg">
                  <stat.icon size={20} />
                </div>
                <span className={cn(
                  "text-xs font-bold px-2 py-1 rounded-full",
                  stat.trend.startsWith('+') ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                )}>
                  {stat.trend}
                </span>
              </div>
              <p className="text-sm text-slate-500 mb-1">{stat.label}</p>
              <p className="text-2xl font-bold dark:text-white">{stat.value}</p>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 p-0">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h2 className="font-bold dark:text-white">User Verification Queue</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Search users..." 
                  className="pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 dark:bg-slate-900 text-sm focus:outline-none"
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4 font-semibold">User</th>
                    <th className="px-6 py-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {[
                    { name: 'Kassahun G.', role: 'Developer', avatar: 'https://i.pravatar.cc/150?u=1' },
                    { name: 'Meron A.', role: 'Designer', avatar: 'https://i.pravatar.cc/150?u=2' },
                  ].map((user, i) => (
                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={user.avatar} className="w-8 h-8 rounded-full" alt="" />
                          <span className="font-medium dark:text-white">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg"><Check size={18} /></button>
                          <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><X size={18} /></button>
                          <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg"><Eye size={18} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="font-bold dark:text-white mb-6">System Health</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Server Load</span>
                  <span className="font-bold dark:text-white">24%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full">
                  <div className="h-full bg-emerald-500 w-[24%]" />
                </div>
              </div>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}