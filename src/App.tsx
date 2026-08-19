import Nav from "./components/Nav"
import Hero from "./components/Hero"
import CapabilityIndex from "./components/CapabilityIndex"
import HelpDeskLab from "./components/HelpDeskLab"
import IncidentTrace from "./components/IncidentTrace"
import EntraIntuneLab from "./components/EntraIntuneLab"
import Experience from "./components/Experience"
import Credentials from "./components/Credentials"
import TechnicalSkills from "./components/TechnicalSkills"
import AiWorkflow from "./components/AiWorkflow"
import Contact from "./components/Contact"

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Nav />
      <main>
        <Hero />
        <CapabilityIndex />
        <HelpDeskLab />
        <IncidentTrace />
        <EntraIntuneLab />
        <Experience />
        <Credentials />
        <TechnicalSkills />
        <AiWorkflow />
        <Contact />
      </main>
    </div>
  )
}
