export default function HeroSection() {
  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'url(/assets/generated/metaverse-hero.dim_1600x600.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Metaverse QA Lab
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive Black-Box Testing Framework for Futuristic Collaboration Platforms
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10">
              VR/AR Testing
            </div>
            <div className="px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10">
              Cross-Device Validation
            </div>
            <div className="px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10">
              CI/CD Integration
            </div>
            <div className="px-4 py-2 rounded-full border border-orange-500/30 bg-orange-500/10">
              Automated Reporting
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
