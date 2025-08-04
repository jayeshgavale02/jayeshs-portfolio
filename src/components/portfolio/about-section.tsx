import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useInView } from "react-intersection-observer"
import skillsData from "@/data/skills.json"

// Combine all skills from JSON into a single array for display
const allSkills = [
  ...skillsData.frontend,
  ...skillsData.backend,
  ...skillsData.frameworks,
  ...skillsData.databases,
  ...skillsData.tools,
  ...skillsData.cloud,
  ...skillsData.others
]

const experience = [
  {
    role: "Full Stack Java Developer Intern",
    company: "Kiran Academy",
    period: "Jan 2025 - Present",
    description: "Developing secure and scalable web applications using Spring Boot, React, and modern Java frameworks. Working on enterprise-level projects with focus on backend development and API integration."
  },
  {
    role: "Web Developer Intern",
    company: "CodSoft",
    period: "Aug 2023",
    description: "Developed responsive web applications using HTML, CSS, JavaScript, and modern frameworks. Collaborated with design teams to implement user-friendly interfaces and optimized web performance."
  }
]

const education = [
  {
    degree: "BE - Computer Science Engineering",
    institution: "Gangamai College of Engineering",
    period: "2022 - 2025",
    grade: "CGPA: 8.02"
  },
  {
    degree: "Diploma - Computer Technology",
    institution: "Ahinsa Polytechnic",
    period: "2020 - 2022",
    grade: "80.80%"
  }
]

export function AboutSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  return (
    <section id="about" className="py-10">
      <div className="container mx-auto px-4" ref={ref}>
        <div className={`text-center mb-16 ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Dedicated Full Stack Java Developer with expertise in building secure, scalable applications using modern technologies
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {/* About Me Bio */}
          <div className={`${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <Card className="glass mb-8">
              <CardContent className="p-8">
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p className="mb-4">
                    👋 Hi, I'm Jayesh Gavale, a recent B.Tech graduate with a strong passion for Full Stack Development. I specialize in building scalable, user-friendly web applications using technologies like Java (Core, JDBC, Servlets, Spring Boot, Hibernate) on the backend and React.js, HTML, CSS, JavaScript on the frontend. I also have hands-on experience with PHP and dynamic web development.
                  </p>
                  <p className="mb-4">
                    I've worked on multiple real-world projects, gaining practical experience in full-stack architecture, RESTful APIs, and modern development tools. I thrive in collaborative environments, enjoy solving complex problems, and am always eager to learn and take on new challenges.
                  </p>
                  <p className="mb-0">
                    🚀 Continuously learning, growing, and excited to contribute to impactful tech solutions.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Skills and Experience */}
          <div className={`${inView ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
            {/* Skills */}
            <Card className="glass mb-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Skills & Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {allSkills.map((skill, index) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="hover-lift cursor-default"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Education */}
            <Card className="glass mb-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-6">Education</h3>
                <div className="space-y-6">
                  {education.map((edu, index) => (
                    <div key={index} className="border-l-2 border-primary/20 pl-4">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{edu.degree}</h4>
                        <Badge variant="outline" className="text-xs">
                          {edu.grade}
                        </Badge>
                      </div>
                      <p className="text-primary font-medium mb-2">{edu.institution}</p>
                      <p className="text-sm text-muted-foreground">{edu.period}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Experience */}
            <Card className="glass">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-6">Experience</h3>
                <div className="space-y-6">
                  {experience.map((exp, index) => (
                    <div key={index} className="border-l-2 border-primary/20 pl-4">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{exp.role}</h4>
                        <Badge variant="outline" className="text-xs">
                          {exp.period}
                        </Badge>
                      </div>
                      <p className="text-primary font-medium mb-2">{exp.company}</p>
                      <p className="text-sm text-muted-foreground">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}