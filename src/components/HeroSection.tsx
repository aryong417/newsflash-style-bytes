import heroImage from "@/assets/hero-dog-training.jpg";

const HeroSection = () => {
  return (
    <section className="relative">
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Main Story */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="category-tag">Featured Training</span>
              <h1 className="headline-major">
                Revolutionary Positive Reinforcement Methods Transform Dog Training Industry
              </h1>
            </div>
            
            <p className="article-excerpt text-lg">
              New research from the Association for Professional Dog Training International 
              reveals that modern positive reinforcement techniques are achieving unprecedented 
              success rates in behavioral modification programs across the globe.
            </p>
            
            <div className="flex items-center space-x-4">
              <span className="byline">By Sarah Mitchell</span>
              <span className="text-sm text-muted-foreground">•</span>
              <span className="text-sm text-muted-foreground">January 15, 2024</span>
              <span className="text-sm text-muted-foreground">•</span>
              <span className="text-sm text-muted-foreground">5 min read</span>
            </div>
            
            <div className="flex space-x-4">
              <button className="btn-primary">
                Read Full Story
              </button>
              <button className="btn-secondary">
                Watch Video
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <img 
              src={heroImage} 
              alt="Professional dog trainer working with golden retriever" 
              className="w-full h-[400px] lg:h-[500px] object-cover rounded-lg shadow-elevated"
            />
            <div className="absolute inset-0 bg-gradient-hero rounded-lg"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;