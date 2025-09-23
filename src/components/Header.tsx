import { useState } from "react";
import { Search, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import LoginDialog from "./LoginDialog";

const Header = () => {
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);
  
  const navigation = [
    "Training", "Behavior", "Health", "Breeds", "Sports", "Lifestyle", "Opinion"
  ];

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-2 text-sm text-muted-foreground border-b border-border">
          <div className="flex items-center space-x-4">
            <span className="font-medium">Monday, January 15, 2024</span>
            <span className="hidden md:block">Latest news and training insights</span>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              Subscribe
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setLoginDialogOpen(true)}
            >
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Main Header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="https://apdt.com/COTD/COTD_unofficial-logo.png" 
              alt="Chronicle of the Dog" 
              className="h-12 w-auto"
            />
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <a
                key={item}
                href="#"
                className="font-medium text-foreground hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Search & Menu */}
          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search articles..." 
                className="pl-10 w-64"
              />
            </div>
            <Button variant="ghost" size="sm" className="lg:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
      
      <LoginDialog 
        open={loginDialogOpen} 
        onOpenChange={setLoginDialogOpen} 
      />
    </header>
  );
};

export default Header;