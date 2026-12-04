import Header from "@/components/Header";
import BreakingNews from "@/components/BreakingNews";
import HeroSection from "@/components/HeroSection";
import FeaturedArticles from "@/components/FeaturedArticles";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <aside className="bg-slate-900 text-white text-center text-sm px-4 py-3">Portfolio prototype by Ariel P. Bayson. Editorial content is illustrative sample copy; this is not an official publication. Account and subscription features are disabled.</aside>
      <Header />
      <BreakingNews />
      
      <main>
        <HeroSection />
        
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <FeaturedArticles />
              
              {/* Additional News Sections */}
              <section className="mt-12">
                <h2 className="headline-section mb-8">Latest Training Insights</h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <article className="news-card p-6">
                    <span className="category-tag mb-3">Research</span>
                    <h3 className="headline-article mb-3">
                      New Study Reveals Optimal Training Session Length
                    </h3>
                    <p className="article-excerpt mb-4">
                      Researchers at the University of Veterinary Medicine find that 15-minute sessions 
                      yield better retention than longer training periods.
                    </p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="byline">Dr. Emily Watson</span>
                      <span>January 11, 2024</span>
                    </div>
                  </article>
                  
                  <article className="news-card p-6">
                    <span className="category-tag mb-3">Certification</span>
                    <h3 className="headline-article mb-3">
                      APDT Announces New Advanced Certification Track
                    </h3>
                    <p className="article-excerpt mb-4">
                      Professional trainers can now pursue specialized certifications in 
                      areas including service dog training and behavioral rehabilitation.
                    </p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="byline">Marcus Thompson</span>
                      <span>January 10, 2024</span>
                    </div>
                  </article>
                </div>
              </section>

              {/* Expert Opinion Section */}
              <section className="mt-12 bg-muted/50 p-8 rounded-lg">
                <h2 className="headline-section mb-6">Expert Opinion</h2>
                <div className="border-l-4 border-primary pl-6">
                  <blockquote className="text-lg italic text-foreground mb-4">
                    "The future of dog training lies in understanding the individual needs of each dog 
                    and adapting our methods accordingly. One size does not fit all."
                  </blockquote>
                  <cite className="byline">
                    Sample editorial quotation for layout demonstration
                  </cite>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Sidebar />
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;