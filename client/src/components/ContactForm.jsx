import { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Twitter, Instagram, Youtube, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate form submission delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // TODO: Implement actual form submission logic here
      toast({
        title: "Message Sent!",
        description: "Thank you for your message! We will get back to you soon.",
      });
      
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Social media links for ACM NCU
  const socialMediaLinks = {
    linkedin: "https://linkedin.com/company/acm-ncu",
    github: "https://github.com/acm-ncu",
    twitter: "https://x.com/acmncu",
    facebook: "https://www.facebook.com/acmncu/",
    instagram: "https://www.instagram.com/acmncu/",
    youtube: "https://www.youtube.com/@northcapuniversityacmstude7009"
  };

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="contact-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="contact-subtitle">
            Have questions? Want to join us? We'd love to hear from you.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="glass-effect rounded-xl p-8 gradient-border" data-testid="contact-form-section">
            <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
            <form className="space-y-6" onSubmit={handleSubmit} data-testid="contact-form">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName" className="block text-sm font-medium mb-2">First Name</Label>
                  <Input 
                    type="text" 
                    id="firstName" 
                    name="firstName" 
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors duration-200" 
                    placeholder="John" 
                    required 
                    disabled={isSubmitting}
                    data-testid="input-firstName"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName" className="block text-sm font-medium mb-2">Last Name</Label>
                  <Input 
                    type="text" 
                    id="lastName" 
                    name="lastName" 
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors duration-200" 
                    placeholder="Doe" 
                    required 
                    disabled={isSubmitting}
                    data-testid="input-lastName"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="email" className="block text-sm font-medium mb-2">Email</Label>
                <Input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors duration-200" 
                  placeholder="john.doe@email.com" 
                  required 
                  disabled={isSubmitting}
                  data-testid="input-email"
                />
              </div>
              
              <div>
                <Label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</Label>
                <Input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors duration-200" 
                  placeholder="I'd like to join ACM NCU" 
                  required 
                  disabled={isSubmitting}
                  data-testid="input-subject"
                />
              </div>
              
              <div>
                <Label htmlFor="message" className="block text-sm font-medium mb-2">Message</Label>
                <Textarea 
                  id="message" 
                  name="message" 
                  rows={4} 
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors duration-200 resize-none" 
                  placeholder="Tell us more about your interest in joining our chapter..." 
                  required 
                  disabled={isSubmitting}
                  data-testid="input-message"
                />
              </div>
              
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                data-testid="button-submit"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
          
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="glass-effect rounded-xl p-8 gradient-border" data-testid="contact-info-section">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4" data-testid="contact-email">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <p className="text-muted-foreground">acm@ncu.edu.in</p>
                    <p className="text-muted-foreground">president.acm@ncu.edu.in</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4" data-testid="contact-phone">
                  <div className="w-10 h-10 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Phone</h4>
                    <p className="text-muted-foreground">+91 120 2441000</p>
                    <p className="text-muted-foreground">Ext: 2250</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4" data-testid="contact-address">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Address</h4>
                    <p className="text-muted-foreground">School of Engineering & Technology</p>
                    <p className="text-muted-foreground">Northcap University</p>
                    <p className="text-muted-foreground">Gurugram, Haryana 122017</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Social Media */}
            <div className="glass-effect rounded-xl p-8 gradient-border" data-testid="social-media-section">
              <h3 className="text-2xl font-bold mb-6">Follow Us</h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                <a 
                  href="https://linkedin.com/company/acm-ncu"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center hover:transform hover:-translate-y-1 transition-all duration-300 group cursor-pointer" 
                  data-testid="social-linkedin"
                  aria-label="Visit our LinkedIn page"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open('https://linkedin.com/company/acm-ncu', '_blank', 'noopener,noreferrer');
                  }}
                >
                  <Linkedin className="text-white text-xl group-hover:scale-110 transition-transform duration-200" />
                </a>
                <a 
                  href="https://github.com/acm-ncu"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg flex items-center justify-center hover:transform hover:-translate-y-1 transition-all duration-300 group cursor-pointer" 
                  data-testid="social-github"
                  aria-label="Visit our GitHub page"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open('https://github.com/acm-ncu', '_blank', 'noopener,noreferrer');
                  }}
                >
                  <Github className="text-white text-xl group-hover:scale-110 transition-transform duration-200" />
                </a>
                <a 
                  href="https://x.com/acmncu"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center hover:transform hover:-translate-y-1 transition-all duration-300 group cursor-pointer" 
                  data-testid="social-twitter"
                  aria-label="Visit our Twitter page"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open('https://x.com/acmncu', '_blank', 'noopener,noreferrer');
                  }}
                >
                  <Twitter className="text-white text-xl group-hover:scale-110 transition-transform duration-200" />
                </a>
                <a 
                  href="https://www.instagram.com/acmncu/"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-lg flex items-center justify-center hover:transform hover:-translate-y-1 transition-all duration-300 group cursor-pointer" 
                  data-testid="social-instagram"
                  aria-label="Visit our Instagram page"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open('https://www.instagram.com/acmncu/', '_blank', 'noopener,noreferrer');
                  }}
                >
                  <Instagram className="text-white text-xl group-hover:scale-110 transition-transform duration-200" />
                </a>
                <a 
                  href="https://www.facebook.com/acmncu/"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center hover:transform hover:-translate-y-1 transition-all duration-300 group cursor-pointer" 
                  data-testid="social-facebook"
                  aria-label="Visit our Facebook page"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open('https://www.facebook.com/acmncu/', '_blank', 'noopener,noreferrer');
                  }}
                >
                  <Facebook className="text-white text-xl group-hover:scale-110 transition-transform duration-200" />
                </a>
                <a 
                  href="https://www.youtube.com/@northcapuniversityacmstude7009"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center hover:transform hover:-translate-y-1 transition-all duration-300 group cursor-pointer" 
                  data-testid="social-youtube"
                  aria-label="Visit our YouTube channel"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open('https://www.youtube.com/@northcapuniversityacmstude7009', '_blank', 'noopener,noreferrer');
                  }}
                >
                  <Youtube className="text-white text-xl group-hover:scale-110 transition-transform duration-200" />
                </a>
              </div>
              
              {/* Social Media Handles */}
              <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                <p><span className="font-medium">@ACMNCU</span> on all platforms</p>
                <p>Follow us for updates on events, workshops, and opportunities!</p>
              </div>
            </div>

            {/* YouTube Channel */}
            <div className="glass-effect rounded-xl p-8 gradient-border" data-testid="youtube-section">
              <h3 className="text-2xl font-bold mb-6">Our YouTube Channel</h3>
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Check out our latest videos featuring workshops, events, and tech talks from industry experts.
                </p>
                
                {/* YouTube Embed */}
                <div className="relative w-full h-64 rounded-lg overflow-hidden bg-muted/20" data-testid="youtube-player">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                    title="ACM NCU YouTube Channel"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">ACM NCU Official</p>
                    <p className="text-sm text-muted-foreground">1.2K subscribers</p>
                  </div>
                  <Button 
                    variant="outline" 
                    className="bg-red-600 hover:bg-red-700 text-white border-red-600 hover:border-red-700"
                    onClick={() => window.open('https://www.youtube.com/@northcapuniversityacmstude7009', '_blank')}
                    data-testid="subscribe-button"
                  >
                    <Youtube className="mr-2 h-4 w-4" />
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}