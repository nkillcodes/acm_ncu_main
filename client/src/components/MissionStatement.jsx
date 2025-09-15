import { Target, Users, Lightbulb, Code } from "lucide-react";

export default function MissionStatement() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="mission-title">
            Our <span className="gradient-text">Mission</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto" data-testid="mission-subtitle">
            To empower students through technology, foster innovation, and build a thriving community of future tech leaders at NCU.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="glass-effect rounded-xl p-6 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300" data-testid="mission-card-excellence">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-4">
              <Target className="text-white text-xl" />
            </div>
            <h3 className="text-lg font-bold mb-2">Excellence</h3>
            <p className="text-sm text-muted-foreground">
              Striving for the highest standards in technical education and professional development.
            </p>
          </div>
          
          <div className="glass-effect rounded-xl p-6 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300" data-testid="mission-card-collaboration">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center mb-4">
              <Users className="text-white text-xl" />
            </div>
            <h3 className="text-lg font-bold mb-2">Collaboration</h3>
            <p className="text-sm text-muted-foreground">
              Building strong partnerships between students, faculty, and industry professionals.
            </p>
          </div>
          
          <div className="glass-effect rounded-xl p-6 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300" data-testid="mission-card-innovation">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-4">
              <Lightbulb className="text-white text-xl" />
            </div>
            <h3 className="text-lg font-bold mb-2">Innovation</h3>
            <p className="text-sm text-muted-foreground">
              Encouraging creative thinking and cutting-edge solutions to real-world challenges.
            </p>
          </div>
          
          <div className="glass-effect rounded-xl p-6 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300" data-testid="mission-card-growth">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center mb-4">
              <Code className="text-white text-xl" />
            </div>
            <h3 className="text-lg font-bold mb-2">Growth</h3>
            <p className="text-sm text-muted-foreground">
              Continuous learning and skill development to prepare for tomorrow's technology landscape.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}