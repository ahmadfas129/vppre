export default function InsightsPage() {
  const articles = [
    {
      title: "The Future of Renewable Energy Trading",
      category: "Energy Markets",
      date: "March 5, 2026",
      excerpt: "Exploring how virtual power plants are transforming the renewable energy landscape and creating new market opportunities.",
      image: "📊"
    },
    {
      title: "Grid Balancing in the Age of Renewables",
      category: "Grid Technology",
      date: "March 1, 2026",
      excerpt: "How distributed energy resources and virtual power plants are solving the intermittency challenge of renewable energy.",
      image: "⚖️"
    },
    {
      title: "AI-Driven Energy Optimization",
      category: "Technology",
      date: "February 28, 2026",
      excerpt: "Machine learning algorithms are revolutionizing energy management and market trading strategies.",
      image: "🤖"
    },
    {
      title: "Sustainability Report 2026",
      category: "Sustainability",
      date: "February 25, 2026",
      excerpt: "Our annual sustainability report shows significant progress in reducing carbon emissions through renewable energy aggregation.",
      image: "🌱"
    },
    {
      title: "Energy Market Analysis Q1 2026",
      category: "Market Analysis",
      date: "February 20, 2026",
      excerpt: "Analyzing energy market trends, pricing patterns, and opportunities for renewable energy producers.",
      image: "📈"
    },
    {
      title: "Battery Storage Integration",
      category: "Technology",
      date: "February 15, 2026",
      excerpt: "How battery storage systems are becoming crucial components of virtual power plants.",
      image: "🔋"
    }
  ];

  return (
    <div className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-textPrimary mb-6 animate-fade-in">
          Insights & Research
        </h1>
        <p className="text-xl md:text-2xl text-textSecondary mb-16">
          Industry insights, market analysis, and research on renewable energy and virtual power plants
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {articles.map((article, index) => (
            <article key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-gradient-to-br from-primary/10 to-highlight/10 h-48 flex items-center justify-center">
                <span className="text-7xl">{article.image}</span>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-primary font-bold uppercase tracking-wider">{article.category}</span>
                  <span className="text-sm text-textSecondary">{article.date}</span>
                </div>
                <h2 className="text-2xl font-bold text-textPrimary mb-4">
                  {article.title}
                </h2>
                <p className="text-textSecondary text-lg mb-6">
                  {article.excerpt}
                </p>
                <a href="#" className="text-primary font-bold hover:text-secondary transition-colors">
                  Read More →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-br from-primary/10 to-highlight/10 p-10 lg:p-12 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold text-textPrimary mb-6">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-textSecondary text-lg mb-8">
            Stay updated with the latest insights on renewable energy markets and virtual power plants
          </p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-xl border-2 border-gray-300 focus:outline-none focus:border-primary transition-colors"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-primary to-secondary text-white px-10 py-4 rounded-xl font-bold hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
