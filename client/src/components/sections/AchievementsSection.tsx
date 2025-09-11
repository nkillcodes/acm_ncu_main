import { Trophy, Award, Laptop, Users, Medal, Star, MapPin, ChartLine, ArrowLeftFromLine } from "lucide-react";

interface Achievement {
  id: string;
  year: string;
  title: string;
  description: string;
  icon: "trophy" | "award" | "laptop" | "users";
  stats: { icon: string; label: string }[];
}

const achievements: Achievement[] = [
  {
    id: "1",
    year: "2024",
    title: "National Coding Championship",
    description: "Our team secured 1st place in the National Inter-University Coding Championship, competing against 150+ universities across India.",
    icon: "trophy",
    stats: [
      { icon: "medal", label: "1st Place" },
      { icon: "users", label: "150+ Universities" }
    ]
  },
  {
    id: "2",
    year: "2024",
    title: "Best Student Chapter Award",
    description: "Recognized as the \"Best ACM Student Chapter\" in North India for outstanding community engagement and technical activities.",
    icon: "award",
    stats: [
      { icon: "star", label: "Best Chapter" },
      { icon: "map", label: "North India" }
    ]
  },
  {
    id: "3",
    year: "2023",
    title: "Hackathon Grand Prize",
    description: "Won the Grand Prize at Delhi Tech Hackathon 2023 for developing an innovative AI-powered educational platform.",
    icon: "laptop",
    stats: [
      { icon: "trophy", label: "Grand Prize" },
      { icon: "robot", label: "AI Platform" }
    ]
  },
  {
    id: "4",
    year: "2023",
    title: "500+ Member Milestone",
    description: "Successfully grew our chapter to over 500 active members, becoming one of the largest ACM chapters in the region.",
    icon: "users",
    stats: [
      { icon: "chart", label: "500+ Members" },
      { icon: "expand", label: "Largest Chapter" }
    ]
  }
];

const getIcon = (iconType: string, size: string = "text-2xl") => {
  switch (iconType) {
    case "trophy":
      return <Trophy className={`${size} text-secondary`} />;
    case "award":
      return <Award className={`${size} text-primary`} />;
    case "laptop":
      return <Laptop className={`${size} text-secondary`} />;
    case "users":
      return <Users className={`${size} text-primary`} />;
    case "medal":
      return <Medal className="mr-1" />;
    case "star":
      return <Star className="mr-1" />;
    case "map":
      return <MapPin className="mr-1" />;
    case "chart":
      return <ChartLine className="mr-1" />;
    case "expand":
      return <ArrowLeftFromLine className="mr-1" />;
    default:
      return <Trophy className={`${size} text-primary`} />;
  }
};

export default function AchievementsSection() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="achievements-title">
            Our <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="achievements-subtitle">
            Celebrating milestones and accomplishments that define our journey.
          </p>
        </div>
        
        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary transform md:-translate-x-1/2"></div>
          
          {/* Achievement Items */}
          <div className="space-y-12">
            {achievements.map((achievement, index) => (
              <div key={achievement.id} className="relative flex items-center" data-testid={`achievement-${achievement.id}`}>
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-gradient-to-br from-primary to-secondary rounded-full transform md:-translate-x-1/2 z-10 border-2 border-background"></div>
                
                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8 md:ml-auto'}`}>
                  <div className="glass-effect rounded-xl p-6 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 bg-gradient-to-r from-primary to-secondary text-white text-xs font-semibold rounded-full">
                        {achievement.year}
                      </span>
                      {getIcon(achievement.icon)}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
                    <p className="text-muted-foreground mb-4">{achievement.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      {achievement.stats.map((stat, statIndex) => (
                        <span key={statIndex} className="flex items-center">
                          {getIcon(stat.icon, "mr-1")}
                          {stat.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
