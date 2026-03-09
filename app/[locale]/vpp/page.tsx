export default function VPPPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-textPrimary mb-6 animate-fade-in">
          Virtual Power Plant
        </h1>
        <p className="text-xl md:text-2xl text-textSecondary mb-16">
          Transform distributed energy resources into a coordinated virtual power plant
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-20">
          <div>
            <h2 className="text-3xl font-bold text-textPrimary mb-6">
              What is a Virtual Power Plant?
            </h2>
            <p className="text-textSecondary text-lg mb-6">
              A virtual power plant (VPP) is a network of decentralized, medium-scale power generating units such as wind farms, solar parks, and Combined Heat and Power (CHP) units, as well as flexible power consumers and storage systems.
            </p>
            <p className="text-textSecondary text-lg">
              The interconnected units are dispatched through a central control room to deliver power exactly where and when it's needed.
            </p>
          </div>
          <div className="bg-gradient-to-br from-primary/20 to-highlight/20 p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all">
            <h3 className="text-2xl font-bold text-textPrimary mb-6">Key Benefits</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-primary mr-2">✓</span>
                <span className="text-textSecondary">Maximize revenue from energy assets</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">✓</span>
                <span className="text-textSecondary">Access energy markets efficiently</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">✓</span>
                <span className="text-textSecondary">Support grid stability</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">✓</span>
                <span className="text-textSecondary">Reduce carbon footprint</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="text-5xl mb-6">🔌</div>
            <h3 className="text-2xl font-bold text-textPrimary mb-4">Energy Aggregation</h3>
            <p className="text-textSecondary text-lg">
              Combine multiple small-scale energy sources into a single, powerful virtual unit.
            </p>
          </div>
          <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="text-5xl mb-6">📡</div>
            <h3 className="text-2xl font-bold text-textPrimary mb-4">Real-time Monitoring</h3>
            <p className="text-textSecondary text-lg">
              Track energy production, consumption, and grid conditions in real-time.
            </p>
          </div>
          <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="text-5xl mb-6">⚙️</div>
            <h3 className="text-2xl font-bold text-textPrimary mb-4">Automated Control</h3>
            <p className="text-textSecondary text-lg">
              AI-driven algorithms optimize energy dispatch and market participation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
