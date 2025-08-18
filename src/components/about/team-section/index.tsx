"use client";

export function TeamSection() {
  const teamMembers = [
    {
      name: "Sarah Chen",
      role: "Co-Founder & CEO",
      bio: "Computer Science graduate from MIT who experienced firsthand the struggle of finding quality study materials. Sarah leads our mission to democratize academic success.",
      image: "/person1.jpeg",
    },
    {
      name: "Marcus Rodriguez",
      role: "Co-Founder & CTO",
      bio: "Former Google engineer and Stanford alum passionate about educational technology. Marcus ensures our platform is secure, scalable, and student-friendly.",
      image: "/person2.jpeg",
    },
    {
      name: "Alex Kim",
      role: "Head of Community",
      bio: "Psychology major turned community builder who understands what students need. Alex creates the supportive environment that makes Notes Mania special.",
      image: "/person.jpeg",
    },
  ];

  return (
    <section className="py-20 px-4  dark:bg-neutral-950 transition-colors">
      <div className="container max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
            Meet the Team
          </h2>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            We&apos;re students and educators who&apos;ve walked in your shoes. Our diverse team 
            combines technical expertise with real classroom experience.
          </p>
        </div>

        {/* Team Members */}
        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white/90 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/10 dark:border-neutral-700 rounded-2xl p-8 space-y-6 shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-center"
            >
              {/* Avatar */}
              <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-white/20 dark:border-white/10">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Name & Role */}
              <div className="space-y-1">
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">{member.name}</h3>
                <p className="text-blue-500 dark:text-blue-400 font-medium">{member.role}</p>
              </div>

              {/* Bio */}
              <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-sm">
                {member.bio}
              </p>
            </div>
          ))}
        </div>

        {/* Closing Note */}
        <div className="mt-16 text-center">
          <div className="bg-white/90 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/10 dark:border-neutral-700 rounded-2xl p-8 max-w-2xl mx-auto shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-neutral-900 dark:text-white">
              Built by Students, for Students
            </h3>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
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
