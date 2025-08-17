import { Shield, Users, Search, Clock, BookOpen, Star } from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: "Secure & Private",
      description: "End-to-end encryption ensures your notes and personal information stay protected.",
      color: "primary"
    },
    {
      icon: Users,
      title: "Collaborative Learning",
      description: "Join study groups, share insights, and learn from your peers in real-time.",
      color: "secondary"
    },
    {
      icon: Search,
      title: "Smart Discovery",
      description: "Find exactly what you need with AI-powered search across all subjects and courses.",
      color: "accent"
    },
    {
      icon: Clock,
      title: "Save Time",
      description: "Stop recreating what already exists. Access quality notes and focus on understanding.",
      color: "primary"
    },
    {
      icon: BookOpen,
      title: "Organized Library",
      description: "Keep all your study materials organized by course, subject, and topic automatically.",
      color: "secondary"
    },
    {
      icon: Star,
      title: "Quality Content",
      description: "Community-rated notes ensure you're always accessing the best study materials.",
      color: "accent"
    }
  ];

  return (
    <section className="py-20 px-4 bg-subtle/30">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center space-y-8 mb-16">
          <div className="space-y-4">
            <h2 className="text-section-heading text-foreground">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Notes Mania combines powerful features with an intuitive design to create 
              the ultimate studying and collaboration experience.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            
            return (
              <div key={index} className="glass rounded-xl p-8 space-y-6 hover-lift">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center
                  ${feature.color === 'primary' ? 'bg-primary/10' : 
                    feature.color === 'secondary' ? 'bg-secondary/10' : 'bg-accent/10'}`}>
                  <Icon className={`w-7 h-7
                    ${feature.color === 'primary' ? 'text-primary' : 
                      feature.color === 'secondary' ? 'text-secondary' : 'text-accent'}`} />
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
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