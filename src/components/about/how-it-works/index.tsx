import { ArrowRight, Upload, Users, Download } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      icon: Upload,
      title: "Share Your Notes",
      description: "Upload your class notes, assignments, and study materials securely to your personal library.",
      color: "primary"
    },
    {
      icon: Users,
      title: "Connect & Discover",
      description: "Find study groups, connect with classmates, and discover high-quality notes from your courses.",
      color: "secondary"
    },
    {
      icon: Download,
      title: "Learn & Succeed",
      description: "Access shared resources, collaborate on projects, and achieve better academic outcomes together.",
      color: "accent"
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center space-y-8 mb-16">
          <div className="space-y-4">
            <h2 className="text-section-heading text-foreground">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Getting started with Notes Mania is simple. Follow these three steps to join 
              thousands of students already learning together.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;
            
            return (
              <div key={index} className="relative">
                {/* Connector Arrow - Hidden on mobile */}
                {!isLast && (
                  <div className="hidden md:block absolute top-20 -right-4 z-10">
                    <ArrowRight className="w-8 h-8 text-muted-foreground/40" />
                  </div>
                )}
                
                <div className="glass rounded-xl p-8 space-y-6 hover-lift h-full">
                  <div className="space-y-4">
                    <div className={`w-16 h-16 rounded-xl flex items-center justify-center 
                      ${step.color === 'primary' ? 'bg-primary/10' : 
                        step.color === 'secondary' ? 'bg-secondary/10' : 'bg-accent/10'}`}>
                      <Icon className={`w-8 h-8 
                        ${step.color === 'primary' ? 'text-primary' : 
                          step.color === 'secondary' ? 'text-secondary' : 'text-accent'}`} />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className={`text-sm font-semibold px-3 py-1 rounded-full
                          ${step.color === 'primary' ? 'bg-primary/10 text-primary' : 
                            step.color === 'secondary' ? 'bg-secondary/10 text-secondary' : 'bg-accent/10 text-accent'}`}>
                          Step {index + 1}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}