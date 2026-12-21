import { useState } from "react";
import Navbar from "./components/Navbar";
import HeroRealm from "./components/HeroRealm";
import AboutQuestLog from "./components/AboutQuestLog";
import ProjectsGrimoire from "./components/ProjectsGrimoire";
import ProjectModal from "./components/ProjectModal";
import SkillTree from "./components/SkillTree";
import CloudVaultModal from "./components/CloudVaultModal";
import ContactGuild from "./components/ContactGuild";
import Footer from "./components/Footer";

export default function App() {
  const [selectedProjectState, setSelectedProjectState] = useState(null);
  const [vaultOpen, setVaultOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0618] text-slate-100">
      <Navbar onOpenVault={() => setVaultOpen(true)} />

      <main>
        <HeroRealm onOpenVault={() => setVaultOpen(true)} />
        <AboutQuestLog />
        <ProjectsGrimoire
          onSelectProject={(project, initialSlide = 0) =>
            setSelectedProjectState({ project, initialSlide })
          }
        />
        <SkillTree onOpenVault={() => setVaultOpen(true)} />
        <ContactGuild />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProjectState?.project || null}
        initialSlide={selectedProjectState?.initialSlide || 0}
        onClose={() => setSelectedProjectState(null)}
      />

      <CloudVaultModal isOpen={vaultOpen} onClose={() => setVaultOpen(false)} />
    </div>
  );
}
