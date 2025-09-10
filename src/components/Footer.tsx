const Footer = () => {
  const sections = [
    {
      title: "Training",
      links: ["Basic Commands", "Advanced Training", "Puppy Classes", "Behavior Modification"]
    },
    {
      title: "Resources",
      links: ["Training Guides", "Expert Articles", "Video Library", "Certification Courses"]
    },
    {
      title: "Community",
      links: ["Trainer Directory", "Forums", "Events", "Success Stories"]
    },
    {
      title: "About",
      links: ["APDT Mission", "Editorial Team", "Contact Us", "Advertise"]
    }
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-1 space-y-4">
            <img 
              src="/lovable-uploads/a9bdded0-b805-4924-8f36-14498c91e5e6.png" 
              alt="Chronicle of the Dog" 
              className="h-12 w-auto brightness-0 invert"
            />
            <p className="text-sm text-primary-foreground/80">
              Your trusted source for professional dog training news, insights, and expert guidance.
            </p>
          </div>

          {/* Navigation Sections */}
          {sections.map((section, index) => (
            <div key={index} className="space-y-4">
              <h4 className="font-heading font-semibold text-lg">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href="#" 
                      className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-6 text-sm text-primary-foreground/80">
              <span>© 2024 Chronicle of the Dog</span>
              <a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className="text-sm text-primary-foreground/80">Follow us:</span>
              <div className="flex space-x-3">
                {["Facebook", "Twitter", "Instagram", "LinkedIn"].map((social) => (
                  <a 
                    key={social} 
                    href="#" 
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;