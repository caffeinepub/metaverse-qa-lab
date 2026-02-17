import TopNav from '../components/TopNav';
import HeroSection from '../components/HeroSection';
import FunctionalScenariosSection from '../components/FunctionalScenariosSection';
import NonFunctionalScenariosSection from '../components/NonFunctionalScenariosSection';
import TestCaseCatalog from '../components/TestCaseCatalog';
import AutomationStrategySection from '../components/AutomationStrategySection';
import CICDPlanSection from '../components/CICDPlanSection';
import RiskAnalysisSection from '../components/RiskAnalysisSection';
import FolderStructureSection from '../components/FolderStructureSection';
import GoLiveSection from '../components/GoLiveSection';
import Footer from '../components/Footer';

export default function PlannerPage() {
  return (
    <div 
      className="min-h-screen"
      style={{
        backgroundImage: 'url(/assets/generated/holo-grid-bg.dim_1024x1024.png)',
        backgroundRepeat: 'repeat',
        backgroundSize: '512px 512px',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="relative">
        <TopNav />
        <HeroSection />
        <FunctionalScenariosSection />
        <NonFunctionalScenariosSection />
        <TestCaseCatalog />
        <AutomationStrategySection />
        <CICDPlanSection />
        <RiskAnalysisSection />
        <FolderStructureSection />
        <GoLiveSection />
        <Footer />
      </div>
    </div>
  );
}
