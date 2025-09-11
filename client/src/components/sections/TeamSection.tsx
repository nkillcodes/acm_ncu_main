import { Linkedin, Github } from "lucide-react";

interface TeamMember {
  id: string;
  name: string;
  position: string;
  major: string;
  photo: string;
  linkedin?: string;
  github?: string;
}

const leadershipTeam: TeamMember[] = [
  {
    id: "1",
    name: "Arjun Sharma",
    position: "Chapter President",
    major: "Computer Science, Final Year",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    linkedin: "#",
    github: "#"
  },
  {
    id: "2",
    name: "Priya Patel",
    position: "Vice President",
    major: "Information Technology, 3rd Year",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    linkedin: "#",
    github: "#"
  },
  {
    id: "3",
    name: "Rahul Kumar",
    position: "Technical Head",
    major: "Computer Science, 3rd Year",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    linkedin: "#",
    github: "#"
  },
  {
    id: "4",
    name: "Sneha Gupta",
    position: "Events Coordinator",
    major: "Computer Applications, 2nd Year",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    linkedin: "#",
    github: "#"
  }
];

const coordinators: TeamMember[] = [
  {
    id: "5",
    name: "Amit Singh",
    position: "Web Development",
    major: "",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    linkedin: "#",
    github: "#"
  },
  {
    id: "6",
    name: "Isha Mehta",
    position: "AI/ML",
    major: "",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    linkedin: "#",
    github: "#"
  },
  {
    id: "7",
    name: "Vikram Joshi",
    position: "Cybersecurity",
    major: "",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    linkedin: "#",
    github: "#"
  },
  {
    id: "8",
    name: "Kavya Nair",
    position: "Data Science",
    major: "",
    photo: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    linkedin: "#",
    github: "#"
  },
  {
    id: "9",
    name: "Rohan Verma",
    position: "Mobile Dev",
    major: "",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    linkedin: "#",
    github: "#"
  }
];

export default function TeamSection() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="team-title">
            Meet Our <span className="gradient-text">Team</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="team-subtitle">
            Dedicated students passionate about advancing computing and technology.
          </p>
        </div>
        
        {/* Leadership Team */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-8" data-testid="leadership-title">Leadership Team</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadershipTeam.map((member) => (
              <div key={member.id} className="glass-effect rounded-xl p-6 text-center gradient-border hover:transform hover:-translate-y-2 transition-all duration-300 group" data-testid={`leader-card-${member.id}`}>
                <img 
                  src={member.photo} 
                  alt={member.name} 
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-2 border-primary/20" 
                />
                <h4 className="text-lg font-bold mb-1">{member.name}</h4>
                <p className="text-primary font-semibold mb-2">{member.position}</p>
                <p className="text-sm text-muted-foreground mb-4">{member.major}</p>
                <div className="flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a 
                    href={member.linkedin} 
                    className="w-8 h-8 bg-primary rounded-full flex items-center justify-center hover:bg-secondary transition-colors duration-200"
                    data-testid={`linkedin-${member.id}`}
                  >
                    <Linkedin className="text-white text-sm" />
                  </a>
                  <a 
                    href={member.github} 
                    className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-200"
                    data-testid={`github-${member.id}`}
                  >
                    <Github className="text-white text-sm" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Department Coordinators */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8" data-testid="coordinators-title">Department Coordinators</h3>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {coordinators.map((coordinator) => (
              <div key={coordinator.id} className="glass-effect rounded-lg p-4 text-center gradient-border hover:transform hover:-translate-y-1 transition-all duration-300 group" data-testid={`coordinator-card-${coordinator.id}`}>
                <img 
                  src={coordinator.photo} 
                  alt={coordinator.name} 
                  className="w-16 h-16 rounded-full mx-auto mb-3 object-cover border border-primary/20" 
                />
                <h5 className="font-semibold mb-1">{coordinator.name}</h5>
                <p className="text-xs text-primary mb-1">{coordinator.position}</p>
                <div className="flex justify-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a 
                    href={coordinator.linkedin} 
                    className="w-6 h-6 bg-primary rounded-full flex items-center justify-center hover:bg-secondary transition-colors duration-200"
                    data-testid={`coordinator-linkedin-${coordinator.id}`}
                  >
                    <Linkedin className="text-white text-xs" />
                  </a>
                  <a 
                    href={coordinator.github} 
                    className="w-6 h-6 bg-muted rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-200"
                    data-testid={`coordinator-github-${coordinator.id}`}
                  >
                    <Github className="text-white text-xs" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
