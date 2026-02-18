import Hero from "@/components/Hero";
import CognitiveLeverage from "@/components/CognitiveLeverage";
import AgentFoundry from "@/components/AgentFoundry";
import VerificationLayer from "@/components/VerificationLayer";
import FrontiersGallery from "@/components/FrontiersGallery";
import NeuralDome from "@/components/NeuralDome";
import ProprietaryTech from "@/components/ProprietaryTech";
import Singularity from "@/components/Singularity";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white relative">
      <Navbar />
      <Hero />
      <CognitiveLeverage />
      <AgentFoundry />
      <VerificationLayer />
      <FrontiersGallery />
      <NeuralDome />
      <ProprietaryTech />
      <Singularity />
      <Footer />
    </main>
  );
}
