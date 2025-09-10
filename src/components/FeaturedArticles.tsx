import groupTrainingImage from "@/assets/group-training.jpg";
import agilityImage from "@/assets/agility-training.jpg";
import therapyDogImage from "@/assets/therapy-dog.jpg";

const FeaturedArticles = () => {
  const articles = [
    {
      id: 1,
      category: "Group Training",
      title: "The Science Behind Successful Group Training Classes",
      excerpt: "Research shows that dogs learn faster in group settings when structured correctly. Here's how to maximize the benefits.",
      author: "Dr. Michael Rodriguez",
      date: "January 14, 2024",
      readTime: "4 min read",
      image: groupTrainingImage,
    },
    {
      id: 2,
      category: "Agility Sports",
      title: "Border Collies Dominate International Agility Championships",
      excerpt: "The breed's natural intelligence and athleticism continue to set records in competitive dog sports worldwide.",
      author: "Jennifer Walsh",
      date: "January 13, 2024",
      readTime: "3 min read",
      image: agilityImage,
    },
    {
      id: 3,
      category: "Therapy Work",
      title: "Therapy Dogs Bring Healing to Healthcare Settings",
      excerpt: "New programs in hospitals and care facilities demonstrate the remarkable impact of trained therapy dogs on patient recovery.",
      author: "Amanda Chen",
      date: "January 12, 2024",
      readTime: "6 min read",
      image: therapyDogImage,
    }
  ];

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="headline-section">Featured Stories</h2>
          <button className="btn-secondary">View All Articles</button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article key={article.id} className="news-card group cursor-pointer">
              <div className="relative overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="category-tag">{article.category}</span>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <h3 className="headline-article line-clamp-2">
                  {article.title}
                </h3>
                
                <p className="article-excerpt line-clamp-3">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span className="byline">{article.author}</span>
                  <div className="flex items-center space-x-2">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedArticles;