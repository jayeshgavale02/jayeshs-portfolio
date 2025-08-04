import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ExternalLink, Github, ArrowRight, Eye } from "lucide-react"
import { useInView } from "react-intersection-observer"
import { useState } from "react"
import projectsData from "@/data/projects.json"

export function ProjectsSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const [showAllProjects, setShowAllProjects] = useState(false)
  
  // Get featured projects for main display
  const featuredProjects = projectsData.filter(project => project.featured)
  
  const renderProjectButtons = (project: any) => {
    const hasLiveUrl = project.liveUrl && project.liveUrl !== ""
    const hasGithubUrl = project.githubUrl && project.githubUrl !== ""
    
    if (hasLiveUrl && hasGithubUrl) {
      // Show both buttons
      return (
        <div className="flex gap-2">
          <Button 
            size="sm" 
            className="bg-gradient-primary hover-glow flex-1"
            onClick={() => window.open(project.liveUrl, '_blank')}
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            Live Demo
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="hover-lift"
            onClick={() => window.open(project.githubUrl, '_blank')}
          >
            <Github className="h-4 w-4" />
          </Button>
        </div>
      )
    } else if (hasGithubUrl) {
      // Show only GitHub button
      return (
        <Button 
          size="sm" 
          className="bg-gradient-primary hover-glow w-full"
          onClick={() => window.open(project.githubUrl, '_blank')}
        >
          <Github className="mr-2 h-4 w-4" />
          View Code
        </Button>
      )
    } else {
      // Show disabled button if no links
      return (
        <Button size="sm" disabled className="w-full">
          <Eye className="mr-2 h-4 w-4" />
          Coming Soon
        </Button>
      )
    }
  }

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4" ref={ref}>
        <div className={`text-center mb-16 ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work in full-stack development, featuring secure and scalable applications built with modern technologies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project, index) => (
            <Card 
              key={project.id}
              className={`hover-lift transition-smooth glass group ${
                inView ? 'animate-fade-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {project.featured && (
                  <Badge className="absolute top-4 left-4 bg-gradient-primary">
                    Featured
                  </Badge>
                )}
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech: string) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                {renderProjectButtons(project)}
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="lg" className="hover-lift">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gradient">
                  All Projects
                </DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {projectsData.map((project) => (
                  <Card key={project.id} className="hover-lift transition-smooth glass group">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {project.featured && (
                        <Badge className="absolute top-2 left-2 bg-gradient-primary text-xs">
                          Featured
                        </Badge>
                      )}
                    </div>
                    
                    <CardContent className="p-4">
                      <h4 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h4>
                      <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                        {project.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-1 mb-3">
                        {project.technologies.slice(0, 3).map((tech: string) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        {project.technologies.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{project.technologies.length - 3}
                          </Badge>
                        )}
                      </div>
                      
                      {renderProjectButtons(project)}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  )
}