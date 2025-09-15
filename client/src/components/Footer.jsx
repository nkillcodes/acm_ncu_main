import { Code, Linkedin, Github, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-muted/20 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1" data-testid="footer-brand">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <Code className="text-white text-lg" />
              </div>
              <span className="text-xl font-bold gradient-text">ACM NCU</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Empowering the next generation of computer scientists through innovation, collaboration, and education.
            </p>
            <div className="flex space-x-3">
              <a 
                href="https://linkedin.com/company/acm-ncu" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200" 
                data-testid="footer-social-linkedin"
              >
                <Linkedin className="text-lg" />
              </a>
              <a 
                href="https://github.com/acm-ncu" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200" 
                data-testid="footer-social-github"
              >
                <Github className="text-lg" />
              </a>
              <a 
                href="https://x.com/acmncu" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200" 
                data-testid="footer-social-twitter"
              >
                <Twitter className="text-lg" />
              </a>
              <a 
                href="https://www.instagram.com/acmncu/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200" 
                data-testid="footer-social-instagram"
              >
                <Instagram className="text-lg" />
              </a>
            </div>
          </div>
          
          {/* Explore */}
          <div data-testid="footer-explore">
            <h3 className="font-bold mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors duration-200" data-testid="footer-link-about">About Us</Link></li>
              <li><Link href="/events" className="text-muted-foreground hover:text-primary transition-colors duration-200" data-testid="footer-link-events">Events</Link></li>
              <li><Link href="/team" className="text-muted-foreground hover:text-primary transition-colors duration-200" data-testid="footer-link-team">Our Team</Link></li>
              <li><Link href="/gallery" className="text-muted-foreground hover:text-primary transition-colors duration-200" data-testid="footer-link-gallery">Gallery</Link></li>
              <li><Link href="/achievements" className="text-muted-foreground hover:text-primary transition-colors duration-200" data-testid="footer-link-achievements">Achievements</Link></li>
            </ul>
          </div>
          
          {/* Resources */}
          <div data-testid="footer-resources">
            <h3 className="font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/resources" className="text-muted-foreground hover:text-primary transition-colors duration-200" data-testid="footer-link-study-materials">Study Materials</Link></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200" data-testid="footer-link-blogs">Technical Blogs</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200" data-testid="footer-link-research">Research Papers</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200" data-testid="footer-link-tutorials">Tutorials</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200" data-testid="footer-link-practice">Coding Practice</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div data-testid="footer-contact">
            <h3 className="font-bold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center" data-testid="footer-contact-email">
                <Mail className="mr-2 text-primary h-4 w-4" />
                acm@ncu.edu.in
              </li>
              <li className="flex items-center" data-testid="footer-contact-phone">
                <Phone className="mr-2 text-primary h-4 w-4" />
                +91 120 2441000
              </li>
              <li className="flex items-start" data-testid="footer-contact-address">
                <MapPin className="mr-2 text-primary h-4 w-4 mt-1" />
                <span>Northcap University<br />Gurugram, Haryana</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground" data-testid="footer-copyright">
            © 2025 ACM NCU Student Chapter. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm" data-testid="footer-privacy">Privacy Policy</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm" data-testid="footer-terms">Terms of Service</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm" data-testid="footer-conduct">Code of Conduct</a>
          </div>
        </div>
      </div>
    </footer>
  );
}