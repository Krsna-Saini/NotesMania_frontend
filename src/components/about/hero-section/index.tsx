import { Button } from "@/components/ui/button";
export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-soft/10 via-background to-secondary-soft/10" />
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent-soft/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary-soft/20 rounded-full blur-3xl" />
      
      <div className="container relative z-10 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <h1 className="text-hero text-foreground">
                Notes that travel with{" "}
                <span className="text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text">
                  your ambitions
                </span>
              </h1>
              <p className="text-subhero text-muted-foreground max-w-lg mx-auto lg:mx-0">
                The trusted platform where students collaborate, share knowledge, and succeed together. 
                Secure, organized, and built by students for students.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-normal hover-lift"
              >
                Start Sharing Notes
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-primary/20 hover:border-primary/40 text-primary hover:bg-primary/5 px-8 py-6 text-lg font-medium rounded-xl transition-all duration-normal"
              >
                How It Works
              </Button>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span>100% Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-secondary rounded-full" />
                <span>Free to Join</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span>Student-Built</span>
              </div>
            </div>
          </div>
          
          {/* Illustration */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <img 
                src="/hero-illustration.png" 
                alt="Students collaborating on notes with AI assistant"
                className="max-w-full h-auto rounded-2xl shadow-glass"
              />
              {/* Floating animation elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-secondary/20 rounded-full animate-pulse" />
              <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-accent/20 rounded-full animate-pulse delay-300" />
              <div className="absolute top-1/2 -right-8 w-4 h-4 bg-primary/20 rounded-full animate-pulse delay-700" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}