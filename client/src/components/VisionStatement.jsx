import { Eye, Zap, Globe, Rocket } from "lucide-react";

export default function VisionStatement() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="vision-title">
            Our <span className="gradient-text">Vision</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto" data-testid="vision-statement">
            To be the premier student computing organization that shapes the future of technology by nurturing innovative minds, fostering collaborative excellence, and creating lasting impact in the digital world.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-effect rounded-xl p-6 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300 text-center" data-testid="vision-card-leadership">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Eye className="text-white text-xl" />
            </div>
            <h3 className="text-lg font-bold mb-2">Visionary Leadership</h3>
            <p className="text-sm text-muted-foreground">
              Developing future tech leaders who drive positive change in society.
            </p>
          </div>
          
          <div className="glass-effect rounded-xl p-6 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300 text-center" data-testid="vision-card-innovation">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Zap className="text-white text-xl" />
            </div>
            <h3 className="text-lg font-bold mb-2">Innovation Hub</h3>
            <p className="text-sm text-muted-foreground">
              Creating an ecosystem where breakthrough ideas come to life.
            </p>
          </div>
          
          <div className="glass-effect rounded-xl p-6 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300 text-center" data-testid="vision-card-global">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Globe className="text-white text-xl" />
            </div>
            <h3 className="text-lg font-bold mb-2">Global Impact</h3>
            <p className="text-sm text-muted-foreground">
              Building solutions that address global challenges and opportunities.
            </p>
          </div>
          
          <div className="glass-effect rounded-xl p-6 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300 text-center" data-testid="vision-card-future">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Rocket className="text-white text-xl" />
            </div>
            <h3 className="text-lg font-bold mb-2">Future Ready</h3>
            <p className="text-sm text-muted-foreground">
              Preparing students for the evolving technology landscape.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}