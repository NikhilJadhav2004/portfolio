import { Briefcase, Trophy, Users, Presentation } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      icon: Trophy,
      title: "Branch Topper",
      organization: "B.Tech ENTC",
      period: "2021 - Present",
      description:
        "Maintaining CGPA of 9.4, consistently ranking as branch topper through dedication and comprehensive understanding of core concepts.",
      highlights: ["9.4 CGPA", "Top Rank", "Academic Excellence"],
    },
    {
      icon: Users,
      title: "Event Organizer",
      organization: "Circuitrix Competition",
      period: "2023",
      description:
        "Successfully organized and coordinated Circuitrix, a technical competition showcasing electronics and circuit design projects.",
      highlights: ["Leadership", "Team Management", "Technical Coordination"],
    },
    {
      icon: Presentation,
      title: "Workshop Participant",
      organization: "Various Technical Workshops",
      period: "2021 - 2024",
      description:
        "Actively participated in numerous workshops on Java development, IoT, web technologies, and software engineering practices.",
      highlights: ["Continuous Learning", "Skill Development", "Networking"],
    },
    {
      icon: Briefcase,
      title: "Project Contributor",
      organization: "Open Source & Academic Projects",
      period: "2022 - Present",
      description:
        "Contributed to various academic and personal projects, gaining hands-on experience in full-stack development and IoT solutions.",
      highlights: ["Practical Experience", "Problem Solving", "Collaboration"],
    },
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Experience & <span className="text-gradient">Achievements</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              My journey through academics and technical excellence
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-1/2" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative animate-fade-in ${
                    index % 2 === 0 ? "md:ml-auto md:pl-8" : "md:mr-auto md:pr-8"
                  } md:w-1/2`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-auto md:right-[-20px] top-6 w-4 h-4 bg-primary rounded-full border-4 border-background z-10 transform -translate-x-1/2 md:translate-x-1/2" />

                  <div className="ml-16 md:ml-0 bg-card p-6 rounded-2xl shadow-[var(--shadow-card)] hover-lift card-hover">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 bg-primary/10 rounded-xl shrink-0">
                        <exp.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                        <p className="text-sm font-medium text-accent mb-1">
                          {exp.organization}
                        </p>
                        <p className="text-xs text-muted-foreground">{exp.period}</p>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {exp.highlights.map((highlight, highlightIndex) => (
                        <span
                          key={highlightIndex}
                          className="px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
