import Navbar from "@/components/Navbar";
import ResourcesSection from "@/components/ResourcesSection";
import Footer from "@/components/Footer";

export default function Resources() {
  return (
    <div>
      <Navbar />
      <main className="pt-16">
        <ResourcesSection />
      </main>
      <Footer />
    </div>
  );
}