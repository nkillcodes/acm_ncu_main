import Navbar from "@/components/Navbar";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";

export default function Gallery() {
  return (
    <div>
      <Navbar />
      <main className="pt-16">
        <GallerySection />
      </main>
      <Footer />
    </div>
  );
}