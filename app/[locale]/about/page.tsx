export default function AboutPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-textPrimary mb-6 text-center animate-fade-in">
          About VPPRE
        </h1>
        <p className="text-xl md:text-2xl text-textSecondary mb-16 text-center max-w-3xl mx-auto">
          Leading the transition to sustainable energy through innovative virtual power plant technology
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-20">
          <div>
            <h2 className="text-3xl font-bold text-textPrimary mb-6">
              Our Mission
            </h2>
            <p className="text-textSecondary mb-4">
              VPPRE is dedicated to accelerating the transition to renewable energy by connecting distributed energy resources and enabling efficient participation in global electricity markets.
            </p>
            <p className="text-textSecondary">
              We believe that virtual power plants are the key to unlocking the full potential of renewable energy, providing grid stability while maximizing revenue for energy producers.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-textPrimary mb-4">
              Our Vision
            </h2>
            <p className="text-textSecondary mb-4">
              We envision a future where 100% renewable energy powers the world, supported by intelligent virtual power plant networks that balance supply and demand in real-time.
            </p>
            <p className="text-textSecondary">
              Through advanced technology and collaborative partnerships, we're building the infrastructure for a sustainable energy future.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary to-secondary text-white p-12 lg:p-16 rounded-2xl mb-20 shadow-2xl">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Our Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">10,000+</p>
              <p className="text-lg">Connected Assets</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">5 GW</p>
              <p className="text-lg">Total Capacity</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">50+</p>
              <p className="text-lg">Countries</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">2M tons</p>
              <p className="text-lg">CO₂ Reduced</p>
            </div>
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-4xl font-bold text-textPrimary mb-12 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-6xl mb-6">🌱</div>
              <h3 className="text-2xl font-bold text-textPrimary mb-4">Sustainability</h3>
              <p className="text-textSecondary text-lg">
                Committed to environmental responsibility and renewable energy adoption
              </p>
            </div>
            <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-6xl mb-6">🤝</div>
              <h3 className="text-2xl font-bold text-textPrimary mb-4">Collaboration</h3>
              <p className="text-textSecondary text-lg">
                Working together with energy producers, grid operators, and communities
              </p>
            </div>
            <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-6xl mb-6">💡</div>
              <h3 className="text-2xl font-bold text-textPrimary mb-4">Innovation</h3>
              <p className="text-textSecondary text-lg">
                Continuously advancing technology to optimize renewable energy systems
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-light to-white p-10 lg:p-12 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold text-textPrimary mb-6 text-center">
            Join Our Team
          </h2>
          <p className="text-textSecondary text-lg text-center mb-8">
            We're always looking for talented individuals passionate about renewable energy
          </p>
          <div className="text-center">
            <a
              href="/contact"
              className="inline-block bg-gradient-to-r from-primary to-secondary text-white font-bold px-10 py-4 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              View Career Opportunities
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
