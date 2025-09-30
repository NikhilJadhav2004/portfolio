import { GraduationCap, Award, Code, Heart } from "lucide-react";
import profileImage from "@/assets/profile.jpg";

const About = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Education",
      description: "B.Tech in ENTC, CGPA 9.4, Branch Topper",
    },
    {
      icon: Award,
      title: "Achievement",
      description: "Organized Circuitrix Competition, Technical Events",
    },
    {
      icon: Code,
      title: "Focus Areas",
      description: "Java, Spring Boot, Database Management, IoT",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "Building scalable applications, Problem solving",
    },
  ];

  const funFacts = [
    "☕ Coffee enthusiast",
    "📚 Continuous learner",
    "🎯 Goal-oriented mindset",
    "🤝 Team player",
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A passionate developer with a strong foundation in computer science
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="space-y-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="flex justify-center mb-6">
                <img 
                  src={profileImage} 
                  alt="Nikhil Jadhav" 
                  className="w-48 h-48 rounded-full object-cover border-4 border-primary/20 shadow-[var(--shadow-glow)]"
                />
              </div>
              <p className="text-foreground leading-relaxed">
                I'm currently pursuing my B.Tech in Electronics and Telecommunication Engineering
                with a CGPA of 9.4, maintaining my position as the branch topper. My journey in
                software development began with a curiosity for problem-solving and has evolved
                into a passion for building scalable, efficient applications.
              </p>
              <p className="text-foreground leading-relaxed">
                My expertise lies in Java ecosystem, including Spring Boot, JDBC, Hibernate, and
                database management. I've worked on various projects ranging from enterprise
                applications to IoT solutions, always focusing on clean code and best practices.
              </p>
              <p className="text-foreground leading-relaxed">
                Beyond academics, I actively participate in technical events, workshops, and
                collaborative projects. I organized the Circuitrix competition, demonstrating my
                leadership and organizational skills alongside technical expertise.
              </p>
            </div>

            <div className="space-y-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-2xl shadow-[var(--shadow-card)] hover-lift card-hover"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card p-8 rounded-2xl shadow-[var(--shadow-card)] animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <h3 className="text-xl font-semibold mb-4 text-center">Fun Facts About Me</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {funFacts.map((fact, index) => (
                <div
                  key={index}
                  className="text-center p-4 bg-secondary/50 rounded-xl hover:bg-primary/10 transition-colors"
                >
                  <p className="text-sm font-medium">{fact}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
