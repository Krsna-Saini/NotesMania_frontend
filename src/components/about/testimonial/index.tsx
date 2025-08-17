import { Star } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Emily Zhang",
      role: "Pre-Med Student, UCLA",
      content: "Notes Mania saved my organic chemistry grade! Finding detailed notes from students who already aced the class was a game-changer.",
      rating: 5,
      course: "Organic Chemistry"
    },
    {
      name: "David Thompson", 
      role: "Engineering Student, MIT",
      content: "The collaborative features are incredible. Our study group uses it to share problem sets and compare solutions. It's like having a study buddy 24/7.",
      rating: 5,
      course: "Calculus III"
    },
    {
      name: "Maya Patel",
      role: "Business Major, NYU", 
      content: "I was struggling with economics until I found comprehensive notes on Notes Mania. The quality and organization made complex concepts finally click.",
      rating: 5,
      course: "Microeconomics"
    },
    {
      name: "James Wilson",
      role: "Psychology Student, Berkeley",
      content: "As someone who learns better from peer explanations, Notes Mania is perfect. Real students explaining concepts in ways that actually make sense.",
      rating: 5,
      course: "Research Methods"
    }
  ];

  return (
    <section className="py-20 px-4 bg-subtle/30">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center space-y-8 mb-16">
          <div className="space-y-4">
            <h2 className="text-section-heading text-foreground">
              Student Success Stories
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from students who&apos;ve transformed their academic journey with Notes Mania. 
              Real stories from real students achieving real results.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="glass rounded-xl p-8 space-y-6 hover-lift">
              <div className="flex items-center gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>
              
              <blockquote className="text-foreground leading-relaxed">
                &quot;{testimonial.content}&quot;
              </blockquote>
              
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
                <span className="bg-accent/10 text-accent text-xs font-medium px-3 py-1 rounded-full">
                  {testimonial.course}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <p className="text-3xl font-bold text-primary">50,000+</p>
              <p className="text-muted-foreground">Active Students</p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-secondary">1M+</p>
              <p className="text-muted-foreground">Notes Shared</p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-accent">500+</p>
              <p className="text-muted-foreground">Universities</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}