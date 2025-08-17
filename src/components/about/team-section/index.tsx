
export function TeamSection() {
  const teamMembers = [
    {
      name: "Sarah Chen",
      role: "Co-Founder & CEO",
      bio: "Computer Science graduate from MIT who experienced firsthand the struggle of finding quality study materials. Sarah leads our mission to democratize academic success.",
      image: "person1" // This would be extracted from the team photos
    },
    {
      name: "Marcus Rodriguez",
      role: "Co-Founder & CTO", 
      bio: "Former Google engineer and Stanford alum passionate about educational technology. Marcus ensures our platform is secure, scalable, and student-friendly.",
      image: "person2"
    },
    {
      name: "Alex Kim",
      role: "Head of Community",
      bio: "Psychology major turned community builder who understands what students need. Alex creates the supportive environment that makes Notes Mania special.",
      image: "person3"
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center space-y-8 mb-16">
          <div className="space-y-4">
            <h2 className="text-section-heading text-foreground">
              Meet the Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We&apos;re students and educators who&apos;ve walked in your shoes. Our diverse team 
              combines technical expertise with real classroom experience.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="glass rounded-xl p-8 space-y-6 hover-lift text-center">
              <div className="space-y-4">
                {/* Placeholder for individual photos - in real implementation would crop from team photos */}
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <span className="text-2xl font-semibold text-primary">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-secondary font-medium">
                    {member.role}
                  </p>
                </div>
              </div>
              
              <p className="text-muted-foreground leading-relaxed text-sm">
                {member.bio}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="glass rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Built by Students, for Students
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Our entire team consists of current students and recent graduates who understand 
              the challenges of academic life. We&apos;re not just building a product—we&apos;re solving 
              problems we face every day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}