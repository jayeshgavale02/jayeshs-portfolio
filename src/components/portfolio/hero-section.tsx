import { Button } from "@/components/ui/button"
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { useInView } from "react-intersection-observer"

export function HeroSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full animate-float blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full animate-float blur-3xl" style={{ animationDelay: '1s' }} />
      </div>

<div className="container mx-auto px-4 relative z-10 mt-[87px] lg:mt-0">
        <div className={`grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {/* Left side - Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-primary/20 shadow-elegant">
                <img
                  src="/src/assets/jayu.jpg"
                  alt="Jayesh Gavale"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Hi, I'm{" "}
              <span className="text-gradient">Jayesh Gavale</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Full Stack Java Developer | Passionate about building secure, scalable, and user-friendly applications
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-12">
              <Button
                size="lg"
                className="bg-gradient-primary hover-glow transition-smooth group"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get In Touch
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <a href="/src/assets/jayesh-gavale.pdf" download>
                <Button
                  variant="outline"
                  size="lg"
                  className="hover-lift transition-smooth"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download CV
                </Button>
              </a>

            </div>

            <div className="flex justify-center lg:justify-start gap-4">
              <a href="https://github.com/jayeshgavale02" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="sm" className="hover-glow">
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </Button>
              </a>
              <a href="https://www.linkedin.com/in/jayesh-gavale-1130b4232/" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="sm" className="hover-glow">
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Button>
              </a>
              <a href="mailto:jayeshgavale2000@gmail.com">
                <Button variant="ghost" size="sm" className="hover-glow">
                  <Mail className="h-5 w-5" />
                  <span className="sr-only">Email</span>
                </Button>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}