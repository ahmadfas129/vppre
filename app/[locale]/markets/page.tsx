export default function MarketsPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-textPrimary mb-6 animate-fade-in">
          Energy Markets
        </h1>
        <p className="text-xl md:text-2xl text-textSecondary mb-16">
          Access global electricity markets through our intelligent trading platform
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mb-20">
          <div className="bg-gradient-to-br from-primary/10 to-highlight/10 p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all">
            <h2 className="text-3xl font-bold text-textPrimary mb-6">
              Electricity Spot Markets
            </h2>
            <p className="text-textSecondary mb-4">
              Trade electricity in day-ahead and intraday markets. Optimize your energy sales with real-time price signals and forecasting.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span className="text-textSecondary">Day-ahead market access</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span className="text-textSecondary">Intraday trading</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span className="text-textSecondary">Price forecasting</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-secondary/10 to-primary/10 p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all">
            <h2 className="text-3xl font-bold text-textPrimary mb-6">
              Balancing Energy Markets
            </h2>
            <p className="text-textSecondary mb-4">
              Provide grid balancing services and earn additional revenue by supporting grid stability.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span className="text-textSecondary">Primary frequency control</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span className="text-textSecondary">Secondary reserves</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span className="text-textSecondary">Tertiary reserves</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-highlight/10 to-accent/10 p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all">
            <h2 className="text-3xl font-bold text-textPrimary mb-6">
              Grid Services Markets
            </h2>
            <p className="text-textSecondary mb-4">
              Offer ancillary services to grid operators and benefit from multiple revenue streams.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span className="text-textSecondary">Reactive power support</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span className="text-textSecondary">Voltage regulation</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span className="text-textSecondary">Black start capability</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-accent/10 to-secondary/10 p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all">
            <h2 className="text-3xl font-bold text-textPrimary mb-6">
              Energy Trading Analytics
            </h2>
            <p className="text-textSecondary mb-4">
              Advanced analytics and AI-driven insights for optimal trading decisions.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span className="text-textSecondary">Real-time market data</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span className="text-textSecondary">Predictive analytics</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span className="text-textSecondary">Performance dashboards</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-dark text-white p-8 rounded-lg text-center">
          <h2 className="text-2xl font-bold mb-4">
            Market Intelligence at Your Fingertips
          </h2>
          <p className="text-lg mb-6 opacity-90">
            Our platform provides real-time market data, forecasting, and automated trading strategies
          </p>
          <a
            href="/signup"
            className="inline-block bg-primary text-white font-semibold px-8 py-4 rounded-lg hover:bg-secondary transition-colors duration-200"
          >
            Start Trading
          </a>
        </div>
      </div>
    </div>
  );
}
