import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import VotingGuide from "@/components/VotingGuide";
import Leadership from "@/components/Leadership";
import Footer from "@/components/Footer";
import PhotoShowcase from "@/components/PhotoShowcase";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <PhotoShowcase />
        <About />
        <VotingGuide />
        <Leadership />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
