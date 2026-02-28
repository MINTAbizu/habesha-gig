import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/30 border-t pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <Briefcase className="text-primary-foreground" size={18} />
              </div>
              <span className="text-xl font-bold">EthioHire</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Ethiopia's premier freelance marketplace connecting top local talent with global opportunities. 
              Empowering the next generation of digital professionals.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-6">For Freelancers</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/search" className="text-muted-foreground hover:text-primary">Find Work</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary">Create Portfolio</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary">Freelance Tips</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary">Success Stories</Link></li>
            </ul>
          </div>

          {/* Hire Talent */}
          <div>
            <h4 className="font-semibold mb-6">For Clients</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/search" className="text-muted-foreground hover:text-primary">Hire Talent</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary">Post a Project</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary">Enterprise Solutions</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary">Trust & Safety</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3 text-muted-foreground">
                <MapPin size={18} className="text-primary shrink-0" />
                <span>Bole, Addis Ababa, Ethiopia</span>
              </li>
              <li className="flex items-center space-x-3 text-muted-foreground">
                <Phone size={18} className="text-primary shrink-0" />
                <span>+251 911 234 567</span>
              </li>
              <li className="flex items-center space-x-3 text-muted-foreground">
                <Mail size={18} className="text-primary shrink-0" />
                <span>hello@ethiohire.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© {currentYear} EthioHire. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="#" className="hover:text-primary">Privacy Policy</Link>
            <Link to="#" className="hover:text-primary">Terms of Service</Link>
            <Link to="#" className="hover:text-primary">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};