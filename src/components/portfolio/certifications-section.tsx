import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Trophy, CheckCircle } from "lucide-react"
import { useInView } from "react-intersection-observer"
import certificationsData from "@/data/certifications.json"

// Add icons to certifications data
const certificationsWithIcons = certificationsData.map(cert => ({
  ...cert,
  icon: cert.type === 'Competition' ? Trophy : CheckCircle
}))

export function CertificationsSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  return (
    <section id="certifications" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4" ref={ref}>
        <div className={`text-center mb-16 ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Certifications & <span className="text-gradient">Achievements</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Recognition and certifications that validate my technical expertise and problem-solving abilities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsWithIcons.map((cert, index) => (
            <Card 
              key={cert.id}
              className={`hover-lift transition-smooth glass group ${
                inView ? 'animate-fade-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <cert.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <Badge 
                        variant={cert.type === 'Competition' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {cert.type}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{cert.date}</span>
                    </div>
                    
                    <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {cert.issuer}
                    </p>
                    {cert.description && (
                      <p className="text-xs text-muted-foreground">
                        {cert.description}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}