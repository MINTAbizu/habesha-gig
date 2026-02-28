import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Briefcase, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { toast } from 'sonner';
import { cn } from '../lib/utils';

export const Register = () => {
  const [userType, setUserType] = useState<'freelancer' | 'client' | null>(null);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-muted/30 py-20">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center space-x-2 mb-8">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Briefcase className="text-primary-foreground" size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight">EthioHire</span>
          </Link>
          <h1 className="text-3xl font-bold">Join as a client or freelancer</h1>
        </div>

        {step === 1 ? (
          <div className="grid md:grid-cols-2 gap-6">
            <Card 
              className={cn(
                "cursor-pointer transition-all border-2",
                userType === 'client' ? "border-primary bg-primary/5" : "hover:border-primary/50"
              )}
              onClick={() => setUserType('client')}
            >
              <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold">I'm a client, hiring for a project</h3>
                <p className="text-sm text-muted-foreground">Find the best talent and get your work done fast.</p>
                {userType === 'client' && <CheckCircle2 className="text-primary" size={24} />}
              </CardContent>
            </Card>

            <Card 
              className={cn(
                "cursor-pointer transition-all border-2",
                userType === 'freelancer' ? "border-primary bg-primary/5" : "hover:border-primary/50"
              )}
              onClick={() => setUserType('freelancer')}
            >
              <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Briefcase className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold">I'm a freelancer, looking for work</h3>
                <p className="text-sm text-muted-foreground">Showcase your skills and find top global opportunities.</p>
                {userType === 'freelancer' && <CheckCircle2 className="text-primary" size={24} />}
              </CardContent>
            </Card>

            <div className="md:col-span-2 mt-4">
              <Button 
                className="w-full h-14 text-lg font-bold" 
                disabled={!userType}
                onClick={() => setStep(2)}
              >
                Create Account <ChevronRight className="ml-2" />
              </Button>
            </div>
            
            <p className="md:col-span-2 text-center text-sm text-muted-foreground mt-4">
              Already have an account? <Link to="/login" className="text-primary font-semibold hover:underline">Log In</Link>
            </p>
          </div>
        ) : (
          <Card className="border-none shadow-xl max-w-md mx-auto">
            <CardContent className="pt-6">
              <Button variant="ghost" className="mb-4 -ml-2" onClick={() => setStep(1)}>
                ← Back
              </Button>
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-2">
                    <label className="text-sm font-medium">First Name</label>
                    <Input placeholder="John" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Last Name</label>
                    <Input placeholder="Doe" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <Input type="email" placeholder="name@example.com" className="pl-10 h-12" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <Input type="password" placeholder="••••••••" className="pl-10 h-12" required />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  By joining, you agree to EthioHire's <a href="#" className="text-primary underline">Terms of Service</a> and <a href="#" className="text-primary underline">Privacy Policy</a>.
                </p>
                <Button type="submit" className="w-full h-12 text-base font-semibold" disabled={loading}>
                  {loading ? "Creating account..." : "Create my account"}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};