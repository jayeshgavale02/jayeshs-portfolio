import { Button } from "@/components/ui/button"
import { Github, Linkedin, Twitter, Mail, Heart } from "lucide-react"

const socialLinks = [
  { icon: Github, href: "https://github.com/jayeshgavale02", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/jayesh-gavale-1130b4232/", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Mail, href: "mailto:jayeshgavale2000@gmail.com", label: "Email" }
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-gradient mb-4">Jayesh Gavale</h3>
            <p className="text-muted-foreground mb-4">
              Full Stack Java Developer passionate about building secure, scalable, and user-friendly applications.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <Button
                  key={social.label}
                  variant="ghost"
                  size="sm"
                  asChild
                  className="hover-glow transition-smooth"
                >
                  <a href={social.href} aria-label={social.label}>
                    <social.icon className="h-5 w-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "Projects", "About", "Certifications", "Contact"].map((item) => (
                <li key={item}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                    className="justify-start p-1 h-auto font-normal text-muted-foreground hover:text-foreground"
                  >
                    {item}
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Full-Stack Development</li>
              <li>Java & Spring Boot</li>
              <li>API Development</li>
              <li>Database Design</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © 2025 Jayesh Gavale. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm flex items-center gap-1 mt-4 md:mt-0">
            Made with <Heart className="h-4 w-4 text-red-500" /> Jayesh Gavale
          </p>
        </div>
      </div>
    </footer>
  )
}