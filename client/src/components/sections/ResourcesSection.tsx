import { Book, FileText, Newspaper, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StudyMaterial {
  id: string;
  name: string;
  type: string;
}

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
}

interface Publication {
  id: string;
  title: string;
  description: string;
  issue: string;
  cover: string;
}

const studyMaterials: StudyMaterial[] = [
  { id: "1", name: "Data Structures & Algorithms", type: "pdf" },
  { id: "2", name: "Object-Oriented Programming", type: "pdf" },
  { id: "3", name: "Database Management Systems", type: "pdf" },
  { id: "4", name: "Computer Networks", type: "pdf" }
];

const blogs: BlogPost[] = [
  {
    id: "1",
    title: "Introduction to Machine Learning",
    excerpt: "A beginner's guide to understanding ML algorithms and their applications in real-world scenarios.",
    author: "Priya Patel",
    date: "Dec 10, 2024"
  },
  {
    id: "2",
    title: "React Best Practices",
    excerpt: "Essential patterns and practices for building scalable React applications in modern web development.",
    author: "Rahul Kumar",
    date: "Dec 8, 2024"
  },
  {
    id: "3",
    title: "Cybersecurity Fundamentals",
    excerpt: "Understanding the basics of cybersecurity and how to protect your applications from common threats.",
    author: "Vikram Joshi",
    date: "Dec 5, 2024"
  }
];

const publications: Publication[] = [
  {
    id: "1",
    title: "ACM Communications",
    description: "Latest research and developments in computing",
    issue: "December 2024 Issue",
    cover: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=100"
  },
  {
    id: "2",
    title: "IEEE Computer Society",
    description: "Computer science and engineering insights",
    issue: "November 2024 Issue",
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=100"
  },
  {
    id: "3",
    title: "Nature Computing",
    description: "Cutting-edge research in computational science",
    issue: "October 2024 Issue",
    cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=100"
  }
];

export default function ResourcesSection() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="resources-title">
            Learning <span className="gradient-text">Resources</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="resources-subtitle">
            Curated materials to accelerate your journey in computer science and technology.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Study Materials */}
          <div className="glass-effect rounded-xl p-8 gradient-border" data-testid="study-materials-section">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-6">
              <Book className="text-white text-xl" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Study Materials</h3>
            <p className="text-muted-foreground mb-6">Comprehensive notes, tutorials, and guides for core computer science subjects.</p>
            
            <div className="space-y-3">
              {studyMaterials.map((material) => (
                <div key={material.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg hover:bg-muted/30 transition-colors duration-200" data-testid={`study-material-${material.id}`}>
                  <div className="flex items-center space-x-3">
                    <FileText className="text-red-400" />
                    <span className="font-medium">{material.name}</span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-secondary transition-colors duration-200" data-testid={`download-${material.id}`}>
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
            
            <Button className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300" data-testid="view-all-materials">
              View All Materials
            </Button>
          </div>
          
          {/* Technical Blogs */}
          <div className="glass-effect rounded-xl p-8 gradient-border" data-testid="blogs-section">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center mb-6">
              <FileText className="text-white text-xl" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Technical Blogs</h3>
            <p className="text-muted-foreground mb-6">Latest insights, tutorials, and industry trends written by our members.</p>
            
            <div className="space-y-4">
              {blogs.map((blog) => (
                <div key={blog.id} className="p-4 bg-muted/20 rounded-lg hover:bg-muted/30 transition-colors duration-200 cursor-pointer" data-testid={`blog-${blog.id}`}>
                  <h4 className="font-semibold mb-2">{blog.title}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{blog.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">By {blog.author}</span>
                    <span className="text-xs text-primary">{blog.date}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <Button variant="outline" className="w-full mt-6 px-6 py-3 glass-effect text-foreground rounded-lg font-semibold hover:border-primary/50 transition-all duration-300" data-testid="read-all-blogs">
              Read All Blogs
            </Button>
          </div>
          
          {/* Magazines & Journals */}
          <div className="glass-effect rounded-xl p-8 gradient-border" data-testid="publications-section">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-6">
              <Newspaper className="text-white text-xl" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Magazines & Journals</h3>
            <p className="text-muted-foreground mb-6">Access to ACM publications, research papers, and industry magazines.</p>
            
            <div className="space-y-4">
              {publications.map((publication) => (
                <div key={publication.id} className="flex items-center space-x-4 p-4 bg-muted/20 rounded-lg hover:bg-muted/30 transition-colors duration-200" data-testid={`publication-${publication.id}`}>
                  <img 
                    src={publication.cover} 
                    alt={publication.title} 
                    className="w-16 h-20 object-cover rounded" 
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">{publication.title}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{publication.description}</p>
                    <span className="text-xs text-primary">{publication.issue}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <Button variant="outline" className="w-full mt-6 px-6 py-3 glass-effect text-foreground rounded-lg font-semibold hover:border-primary/50 transition-all duration-300" data-testid="access-library">
              Access Library
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
