export default function ProducersPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-textPrimary mb-6 animate-fade-in">
          Energy Producers
        </h1>
        <p className="text-xl md:text-2xl text-textSecondary mb-16">
          Join thousands of renewable energy producers in our virtual power plant network
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mb-20">
          <ProducerCard
            icon="☀️"
            title="Solar Farm Operators"
            description="Connect your solar installations to maximize revenue through energy market participation."
          />
          <ProducerCard
            icon="💨"
            title="Wind Power Operators"
            description="Optimize wind energy production with intelligent grid balancing and market trading."
          />
          <ProducerCard
            icon="🔋"
            title="Battery Storage Providers"
            description="Monetize battery capacity through flexible energy storage and grid services."
          />
          <ProducerCard
            icon="🌱"
            title="Biogas & Hydro Producers"
            description="Integrate biogas and hydroelectric assets into the virtual power plant."
          />
        </div>

        <div className="bg-gradient-to-br from-light to-white p-10 lg:p-12 rounded-2xl shadow-lg mb-20">
          <h2 className="text-3xl font-bold text-textPrimary mb-10">
            How to Join Our Platform
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            <div>
              <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl mb-4">
                1
              </div>
              <h3 className="text-lg font-bold text-textPrimary mb-2">Register Your Assets</h3>
              <p className="text-textSecondary">
                Create an account and register your renewable energy assets on our platform.
              </p>
            </div>
            <div>
              <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl mb-4">
                2
              </div>
              <h3 className="text-lg font-bold text-textPrimary mb-2">Connect & Verify</h3>
              <p className="text-textSecondary">
                Connect your energy systems and complete technical verification.
              </p>
            </div>
            <div>
              <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl mb-4">
                3
              </div>
              <h3 className="text-lg font-bold text-textPrimary mb-2">Start Trading</h3>
              <p className="text-textSecondary">
                Begin participating in energy markets and earning revenue.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center bg-gradient-to-r from-primary to-secondary text-white py-16 px-8 rounded-2xl shadow-2xl">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Maximize Your Energy Revenue?
          </h2>
          <a
            href="/signup"
            className="inline-block bg-white text-primary font-bold px-10 py-4 rounded-xl hover:bg-light transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Join as Energy Producer
          </a>
        </div>
      </div>
    </div>
  );
}

function ProducerCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="text-6xl mb-6">{icon}</div>
      <h3 className="text-xl font-bold text-textPrimary mb-4">{title}</h3>
      <p className="text-textSecondary text-lg">{description}</p>
    </div>
  );
}
