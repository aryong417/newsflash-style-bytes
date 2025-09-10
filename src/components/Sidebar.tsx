const Sidebar = () => {
  const trendingTopics = [
    "Puppy Training Essentials",
    "Aggressive Dog Rehabilitation",
    "Clicker Training Methods",
    "Service Dog Standards",
    "Canine Nutrition Guidelines"
  ];

  const recentNews = [
    {
      title: "New Certification Program Launches",
      time: "2 hours ago"
    },
    {
      title: "Study: Dogs Understand Human Emotions",
      time: "5 hours ago"
    },
    {
      title: "International Training Standards Updated",
      time: "1 day ago"
    },
    {
      title: "Rescue Training Success Stories",
      time: "2 days ago"
    }
  ];

  return (
    <aside className="space-y-8">
      {/* Newsletter Signup */}
      <div className="news-card p-6">
        <h3 className="font-heading font-bold text-lg mb-4">
          Stay Updated
        </h3>
        <p className="article-excerpt mb-4">
          Get the latest training insights and industry news delivered to your inbox.
        </p>
        <div className="space-y-3">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button className="btn-primary w-full">
            Subscribe Now
          </button>
        </div>
      </div>

      {/* Trending Topics */}
      <div className="news-card p-6">
        <h3 className="font-heading font-bold text-lg mb-4">
          Trending Topics
        </h3>
        <ul className="space-y-3">
          {trendingTopics.map((topic, index) => (
            <li key={index}>
              <a 
                href="#" 
                className="text-sm text-foreground hover:text-primary transition-colors"
              >
                {topic}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Recent News */}
      <div className="news-card p-6">
        <h3 className="font-heading font-bold text-lg mb-4">
          Recent Updates
        </h3>
        <div className="space-y-4">
          {recentNews.map((item, index) => (
            <div key={index} className="border-b border-border last:border-0 pb-3 last:pb-0">
              <a 
                href="#" 
                className="block headline-article text-sm line-clamp-2 mb-1"
              >
                {item.title}
              </a>
              <span className="text-xs text-muted-foreground">
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Advertisement Placeholder */}
      <div className="news-card p-6 text-center bg-muted">
        <div className="h-64 flex items-center justify-center">
          <div className="text-center">
            <h4 className="font-heading font-semibold mb-2">
              Professional Training Equipment
            </h4>
            <p className="text-sm text-muted-foreground">
              Discover premium tools for effective dog training
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;