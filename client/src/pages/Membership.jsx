import Navbar from "@/components/Navbar";
import MembershipHero from "@/components/MembershipHero";
import MembershipBenefits from "@/components/MembershipBenefits";
import MembershipTestimonials from "@/components/MembershipTestimonials";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Membership() {
  return (
    <div>
      <Navbar />
      <main className="pt-16">
        <MembershipHero />
        <MembershipBenefits />
        <MembershipTestimonials />
        <CTASection 
          title="Ready to Join Our Community?"
          subtitle="Take the first step towards transforming your tech career and connecting with a vibrant community of innovators."
          buttonText="Become a Member"
          buttonLink="/membership"
          showStats={false}
        />
      </main>
      <Footer />
    </div>
  );
}