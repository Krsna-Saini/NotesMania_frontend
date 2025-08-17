import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";

export function CTASection() {
  const benefits = [
    "Free to join and start sharing",
    "Access to thousands of verified notes", 
    "Connect with students in your courses",
    "Secure and private platform"
  ];

  return (
    <section className="py-20 px-4">
      <div className="container max-w-4xl mx-auto">
        <div className="glass rounded-xl p-8 md:p-16 text-center space-y-8 hover-lift">
          <div className="space-y-6">
            <h2 className="text-section-heading text-foreground">
              Ready to Study Smarter?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of students who are already collaborating, sharing knowledge, 
              and achieving better grades together. Your academic success story starts here.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto text-left">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-success" />
                </div>
                <span className="text-foreground">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-normal hover-lift group"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-normal" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-primary/20 hover:border-primary/40 text-primary hover:bg-primary/5 px-8 py-6 text-lg font-medium rounded-xl transition-all duration-normal"
              >
                Watch Demo
              </Button>
            </div>
            
            <p className="text-sm text-muted-foreground">
              No credit card required • Join in under 2 minutes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}