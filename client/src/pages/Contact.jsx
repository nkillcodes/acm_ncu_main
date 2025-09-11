import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Contact() {
  return (
    <div>
      <Navbar />
      <main className="pt-16">
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}