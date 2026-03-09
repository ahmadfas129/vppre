import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Hero />
      
      {/* Virtual Power Plant Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-textPrimary mb-6">
              Virtual Power Plant Network
            </h2>
            <p className="text-lg md:text-xl text-textSecondary max-w-3xl mx-auto leading-relaxed">
              Aggregate and optimize distributed energy resources for maximum efficiency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <FeatureCard
              icon="⚡"
              title="Distributed Energy Resources"
              description="Connect solar, wind, and battery systems."
            />
            <FeatureCard
              icon="⚖️"
              title="Grid Balancing"
              description="Support grid stability with aggregated energy assets."
            />
            <FeatureCard
              icon="📈"
              title="Energy Market Trading"
              description="Participate in electricity spot and balancing markets."
            />
            <FeatureCard
              icon="📊"
              title="Renewable Portfolio Management"
              description="Monitor and manage renewable assets."
            />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-light to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-textPrimary mb-6">
              Why Choose VPPRE
            </h2>
            <p className="text-lg text-textSecondary max-w-2xl mx-auto">
              Leading the renewable energy revolution with cutting-edge technology
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-6xl mb-6 animate-bounce">🌍</div>
              <h3 className="text-2xl font-bold text-textPrimary mb-4">Global Markets</h3>
              <p className="text-textSecondary leading-relaxed">
                Access electricity markets worldwide with our comprehensive platform
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-6xl mb-6 animate-bounce" style={{animationDelay: '0.2s'}}>🤖</div>
              <h3 className="text-2xl font-bold text-textPrimary mb-4">AI Optimization</h3>
              <p className="text-textSecondary leading-relaxed">
                Intelligent energy trading algorithms powered by machine learning
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-6xl mb-6 animate-bounce" style={{animationDelay: '0.4s'}}>💰</div>
              <h3 className="text-2xl font-bold text-textPrimary mb-4">Revenue Growth</h3>
              <p className="text-textSecondary leading-relaxed">
                Maximize returns on energy assets with data-driven insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-primary via-secondary to-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 animate-fade-in">
            Ready to Join the Energy Revolution?
          </h2>
          <p className="text-xl md:text-2xl mb-10 opacity-95 max-w-3xl mx-auto leading-relaxed">
            Connect your renewable energy assets to our virtual power plant platform today
          </p>
          <a
            href="/signup"
            className="inline-block bg-white text-primary font-bold px-10 py-5 rounded-xl hover:bg-light transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105"
          >
            Get Started Now →
          </a>
        </div>
      </section>
    </>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="group bg-white p-8 rounded-2xl border-2 border-light hover:border-primary transition-all duration-300 hover:shadow-xl transform hover:-translate-y-2">
      <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">{icon}</div>
      <h3 className="text-xl font-bold text-textPrimary mb-3">{title}</h3>
      <p className="text-textSecondary leading-relaxed">{description}</p>
    </div>
  );
}
