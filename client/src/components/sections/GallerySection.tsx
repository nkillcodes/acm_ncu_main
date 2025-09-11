import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Technical Workshop"
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Hackathon Event"
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Networking Event"
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Award Ceremony"
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Chapter Group Photo"
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "AI/ML Workshop"
  },
  {
    id: "7",
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Tech Conference"
  },
  {
    id: "8",
    src: "https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    alt: "Coding Collaboration"
  }
];

export default function GallerySection() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedImageIndex(index);
  const closeLightbox = () => setSelectedImageIndex(null);
  
  const nextImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % galleryImages.length);
    }
  };
  
  const prevImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="gallery-title">
            Event <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="gallery-subtitle">
            Capturing moments of innovation, learning, and collaboration.
          </p>
        </div>
        
        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8" data-testid="gallery-grid">
          {galleryImages.map((image, index) => (
            <div 
              key={image.id} 
              className="glass-effect rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 cursor-pointer"
              onClick={() => openLightbox(index)}
              data-testid={`gallery-image-${image.id}`}
            >
              <img 
                src={image.src} 
                alt={image.alt} 
                className="w-full h-32 md:h-40 object-cover" 
              />
            </div>
          ))}
        </div>
        
        {/* Load More Button */}
        <div className="text-center">
          <Button 
            variant="outline"
            className="px-8 py-3 glass-effect text-foreground rounded-lg font-semibold hover:border-primary/50 transition-all duration-300"
            data-testid="button-load-more"
          >
            Load More Photos
          </Button>
        </div>
      </div>
      
      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center" data-testid="lightbox-modal">
          <div className="relative max-w-4xl max-h-full p-4">
            <button 
              className="absolute top-4 right-4 text-white text-2xl z-10 hover:text-primary transition-colors duration-200"
              onClick={closeLightbox}
              data-testid="lightbox-close"
            >
              <X />
            </button>
            <img 
              src={galleryImages[selectedImageIndex].src} 
              alt={galleryImages[selectedImageIndex].alt} 
              className="max-w-full max-h-full object-contain rounded-lg" 
            />
            <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
              <button 
                className="text-white text-2xl hover:text-primary transition-colors duration-200"
                onClick={prevImage}
                data-testid="lightbox-prev"
              >
                <ChevronLeft />
              </button>
            </div>
            <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
              <button 
                className="text-white text-2xl hover:text-primary transition-colors duration-200"
                onClick={nextImage}
                data-testid="lightbox-next"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
