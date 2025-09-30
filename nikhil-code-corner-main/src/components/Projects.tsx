import { Button } from "./ui/button";
import { Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Bank Management System",
      description:
        "A comprehensive banking application with account management, transactions, and reporting features. Built with Java, Spring Boot, and MySQL.",
      technologies: ["Java", "Spring Boot", "MySQL", "JDBC", "Hibernate"],
      github: "https://github.com",
    },
    {
      title: "Employee Management System",
      description:
        "Enterprise-level employee management solution with CRUD operations, role-based access control, and performance tracking.",
      technologies: ["Java", "Servlets", "JSP", "MySQL", "HTML/CSS"],
      github: "https://github.com",
    },
    {
      title: "IoT Cattle Health Monitoring",
      description:
        "Smart IoT solution for monitoring cattle health using sensors, real-time data collection, and predictive analytics for early disease detection.",
      technologies: ["Arduino", "Sensors", "Python", "Flask", "IoT"],
      github: "https://github.com",
    },
    {
      title: "GPS Tracker System",
      description:
        "Real-time GPS tracking system using Arduino and Flask backend. Features include location history, geofencing, and mobile notifications.",
      technologies: ["Arduino", "GPS Module", "Flask", "Python", "REST API"],
      github: "https://github.com",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A selection of my recent work and personal projects
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl shadow-[var(--shadow-card)] overflow-hidden hover-lift card-hover animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="text-6xl font-bold text-primary/20">{index + 1}</div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => window.open(project.github, "_blank")}
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
