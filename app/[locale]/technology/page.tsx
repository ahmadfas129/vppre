export default function TechnologyPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-textPrimary mb-6 animate-fade-in">
          Technology Platform
        </h1>
        <p className="text-xl md:text-2xl text-textSecondary mb-16">
          Advanced energy management solutions powered by AI and real-time data
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-20">
          <div>
            <h2 className="text-3xl font-bold text-textPrimary mb-6">
              Energy Asset Aggregation
            </h2>
            <p className="text-textSecondary text-lg mb-6">
              Our platform seamlessly connects and aggregates distributed energy resources, creating a unified virtual power plant that can participate in energy markets as a single entity.
            </p>
            <div className="space-y-3">
              <TechFeature title="Multi-technology support" description="Solar, wind, battery, biogas, hydro" />
              <TechFeature title="Scalable architecture" description="From kW to GW capacity" />
              <TechFeature title="Secure communication" description="Encrypted data transmission" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary/20 to-highlight/20 p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🔌</div>
              <p className="text-lg font-semibold text-textPrimary">Connected Assets</p>
              <p className="text-4xl font-bold text-primary mt-2">10,000+</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="bg-gradient-to-br from-secondary/20 to-accent/20 p-8 rounded-lg flex items-center justify-center order-2 md:order-1">
            <div className="text-center">
              <div className="text-6xl mb-4">📡</div>
              <p className="text-lg font-semibold text-textPrimary">Data Points Processed</p>
              <p className="text-4xl font-bold text-secondary mt-2">1M+/sec</p>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-2xl font-bold text-textPrimary mb-4">
              Real-time Grid Monitoring
            </h2>
            <p className="text-textSecondary mb-4">
              Monitor grid conditions, energy production, and consumption in real-time with our advanced IoT infrastructure and analytics platform.
            </p>
            <div className="space-y-3">
              <TechFeature title="Live dashboards" description="Real-time visualization" />
              <TechFeature title="Predictive maintenance" description="AI-driven alerts" />
              <TechFeature title="Performance analytics" description="Detailed reporting" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-bold text-textPrimary mb-4">
              AI-driven Energy Optimization
            </h2>
            <p className="text-textSecondary mb-4">
              Machine learning algorithms optimize energy dispatch, market participation, and revenue generation based on weather forecasts, market prices, and grid conditions.
            </p>
            <div className="space-y-3">
              <TechFeature title="Demand forecasting" description="Advanced ML models" />
              <TechFeature title="Price prediction" description="Market intelligence" />
              <TechFeature title="Automated optimization" description="24/7 operation" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-highlight/20 to-primary/20 p-8 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🤖</div>
              <p className="text-lg font-semibold text-textPrimary">Optimization Efficiency</p>
              <p className="text-4xl font-bold text-highlight mt-2">98.5%</p>
            </div>
          </div>
        </div>

        <div className="bg-light p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-textPrimary mb-6">
            Platform Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start">
              <div className="text-2xl mr-4">🛡️</div>
              <div>
                <h3 className="font-bold text-textPrimary mb-2">Enterprise Security</h3>
                <p className="text-textSecondary text-sm">Bank-grade encryption and security protocols</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-2xl mr-4">⚡</div>
              <div>
                <h3 className="font-bold text-textPrimary mb-2">High Performance</h3>
                <p className="text-textSecondary text-sm">Low latency data processing and trading</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-2xl mr-4">🔄</div>
              <div>
                <h3 className="font-bold text-textPrimary mb-2">API Integration</h3>
                <p className="text-textSecondary text-sm">RESTful APIs for seamless integration</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TechFeature({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex items-start">
      <span className="text-primary mr-3 text-xl">✓</span>
      <div>
        <p className="font-semibold text-textPrimary">{title}</p>
        <p className="text-sm text-textSecondary">{description}</p>
      </div>
    </div>
  );
}
