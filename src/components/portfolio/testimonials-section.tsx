import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star } from "lucide-react"
import { useInView } from "react-intersection-observer"

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Tech Lead",
    company: "Kiran Academy",
    content: "Jayesh has shown exceptional skills in Java development during his internship. His ability to understand complex requirements and implement scalable solutions is impressive.",
    rating: 5,
    initials: "RS"
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Senior Developer",
    company: "CodSoft",
    content: "Working with Jayesh was a great experience. He demonstrated strong problem-solving skills and delivered clean, maintainable code. His dedication to learning is remarkable.",
    rating: 5,
    initials: "PP"
  },
  {
    id: 3,
    name: "Amit Kumar",
    role: "Project Manager",
    company: "Tech Solutions",
    content: "Jayesh's full-stack development skills and attention to detail made him a valuable team member. His work on backend APIs and frontend integration was outstanding.",
    rating: 5,
    initials: "AK"
  }
]

export function TestimonialsSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4" ref={ref}>
        <div className={`text-center mb-16 ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            What People <span className="text-gradient">Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Feedback from colleagues and mentors who have worked with me on various projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.id}
              className={`hover-lift transition-smooth glass ${
                inView ? 'animate-fade-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <blockquote className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </blockquote>
                
                <div className="flex items-center gap-3">
                  <Avatar className="border-2 border-primary/20">
                    <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </p>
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