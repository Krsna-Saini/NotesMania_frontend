export function MissionSection() {
  return (
    <section className="py-20 px-4 bg-subtle/30">
      <div className="container max-w-4xl mx-auto text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-section-heading text-foreground">
              Why We Exist
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </div>
          
          <div className="glass rounded-xl p-8 md:p-12 space-y-6 hover-lift">
            <p className="text-lg md:text-xl text-foreground leading-relaxed">
              We believe that knowledge shared is knowledge multiplied. Every semester, millions of students 
              struggle alone with complex concepts that their peers have already mastered. Notes Mania exists 
              to break down these barriers and create a world where academic success is collaborative, 
              accessible, and achievable for everyone.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto">
                  <div className="w-6 h-6 bg-primary rounded-full" />
                </div>
                <h3 className="font-semibold text-foreground">Collaboration</h3>
                <p className="text-sm text-muted-foreground">Learning together, achieving more</p>
              </div>
              
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto">
                  <div className="w-6 h-6 bg-secondary rounded-full" />
                </div>
                <h3 className="font-semibold text-foreground">Trust</h3>
                <p className="text-sm text-muted-foreground">Safe, verified, and reliable</p>
              </div>
              
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto">
                  <div className="w-6 h-6 bg-accent rounded-full" />
                </div>
                <h3 className="font-semibold text-foreground">Growth</h3>
                <p className="text-sm text-muted-foreground">Empowering academic excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}