const BreakingNews = () => {
  const breakingNews = [
    "New APDT certification standards announced for 2024",
    "Study reveals positive reinforcement training increases dog happiness by 40%",
    "International Dog Training Summit scheduled for March in Denver",
    "Rescue dogs show remarkable progress in specialized therapy training program"
  ];

  return (
    <div className="bg-news-breaking text-news-breaking-foreground overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex items-center py-2">
          <div className="flex-shrink-0 mr-4">
            <span className="breaking-news">BREAKING</span>
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="animate-ticker whitespace-nowrap">
              {breakingNews.map((item, index) => (
                <span key={index} className="inline-block mr-8 text-sm font-medium">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BreakingNews;