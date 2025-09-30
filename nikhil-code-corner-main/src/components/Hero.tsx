import { Button } from "./ui/button";
import { Download, Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  const handleDownloadResume = () => {
    window.open("/nikhiljadhav_resume.pdf", "_blank");
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
      style={{
        background: "var(--gradient-hero)",
      }}
    >
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <div className="mb-6">
            <h2 className="text-sm sm:text-base font-semibold text-accent mb-2 animate-fade-in">
              👋 Hello, I'm
            </h2>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 text-gradient">
              Nikhil Jadhav
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground mb-4">
              Aspiring Java Developer | ENTC Student
            </p>
          </div>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Passionate about building scalable applications and solving problems with code.
            Currently pursuing B.Tech in ENTC with a CGPA of 9.4
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              variant="hero"
              size="lg"
              onClick={handleDownloadResume}
              className="w-full sm:w-auto"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="w-full sm:w-auto"
            >
              Get in Touch
            </Button>
          </div>

          <div className="flex items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover-lift shadow-md"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover-lift shadow-md"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:nikhil@example.com"
              className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover-lift shadow-md"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
