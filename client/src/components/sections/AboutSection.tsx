import { Target, Eye, Globe, Presentation, Trophy, Users, GitBranch } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="about-title">
            About <span className="gradient-text">ACM NCU</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="about-subtitle">
            Advancing computing as a science and profession through innovation, collaboration, and education.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Mission */}
          <div className="glass-effect rounded-xl p-8 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300" data-testid="mission-card">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-6">
              <Target className="text-white text-xl" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-muted-foreground">
              To foster innovation in computing education, provide networking opportunities, and bridge the gap between academic learning and industry requirements through hands-on workshops, technical events, and collaborative projects.
            </p>
          </div>
          
          {/* Vision */}
          <div className="glass-effect rounded-xl p-8 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300" data-testid="vision-card">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center mb-6">
              <Eye className="text-white text-xl" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-muted-foreground">
              To become the leading student computing organization that empowers the next generation of computer scientists and engineers to solve real-world problems through cutting-edge technology and collaborative innovation.
            </p>
          </div>
          
          {/* ACM Global */}
          <div className="glass-effect rounded-xl p-8 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300" data-testid="acm-global-card">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-6">
              <Globe className="text-white text-xl" />
            </div>
            <h3 className="text-2xl font-bold mb-4">ACM Global</h3>
            <p className="text-muted-foreground">
              As part of the world's largest educational and scientific computing society, we connect NCU students to a global network of computing professionals, researchers, and innovators spanning 190 countries worldwide.
            </p>
          </div>
        </div>
        
        {/* What We Do */}
        <div className="glass-effect rounded-xl p-8 gradient-border" data-testid="what-we-do-section">
          <h3 className="text-3xl font-bold mb-8 text-center">What We Do</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center" data-testid="activity-workshops">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Presentation className="text-white text-2xl" />
              </div>
              <h4 className="font-semibold mb-2">Technical Workshops</h4>
              <p className="text-sm text-muted-foreground">Hands-on learning sessions on latest technologies</p>
            </div>
            <div className="text-center" data-testid="activity-competitions">
              <div className="w-16 h-16 bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="text-white text-2xl" />
              </div>
              <h4 className="font-semibold mb-2">Competitions</h4>
              <p className="text-sm text-muted-foreground">Programming contests and hackathons</p>
            </div>
            <div className="text-center" data-testid="activity-networking">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white text-2xl" />
              </div>
              <h4 className="font-semibold mb-2">Networking</h4>
              <p className="text-sm text-muted-foreground">Connect with industry professionals</p>
            </div>
            <div className="text-center" data-testid="activity-research">
              <div className="w-16 h-16 bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <GitBranch className="text-white text-2xl" />
              </div>
              <h4 className="font-semibold mb-2">Research Projects</h4>
              <p className="text-sm text-muted-foreground">Collaborative research opportunities</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
