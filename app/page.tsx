"use client"
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from "lucide-react"
import { useEffect, useState } from "react"

export default function Home() {
  const [showCards, setShowCards] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowCards(true)
    }, 1000)

    const cursor = document.createElement("div")
    cursor.className = "custom-cursor"
    document.body.appendChild(cursor)

    const particles: HTMLDivElement[] = []
    let mouseX = 0
    let mouseY = 0
    let particleIndex = 0

    const colors = ["#d4af37", "#ffd700", "#20b2aa", "#48d1cc", "#daa520", "#40e0d0"]

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.left = `${mouseX - 10}px`
      cursor.style.top = `${mouseY - 10}px`

      if (particleIndex % 2 === 0) {
        const particle = document.createElement("div")
        particle.className = "cursor-particle"
        particle.style.left = `${mouseX}px`
        particle.style.top = `${mouseY}px`
        particle.style.background = colors[Math.floor(Math.random() * colors.length)]
        document.body.appendChild(particle)
        particles.push(particle)

        const angle = (particleIndex * 30) % 360
        const radius = 50

        setTimeout(() => {
          const x = Math.cos((angle * Math.PI) / 180) * radius
          const y = Math.sin((angle * Math.PI) / 180) * radius
          particle.style.transform = `translate(${x}px, ${y}px) scale(0)`
          particle.style.opacity = "0"
        }, 10)

        setTimeout(() => {
          particle.remove()
          const index = particles.indexOf(particle)
          if (index > -1) particles.splice(index, 1)
        }, 1000)
      }
      particleIndex++
    }

    document.addEventListener("mousemove", handleMouseMove)

    return () => {
      clearTimeout(timer)
      document.removeEventListener("mousemove", handleMouseMove)
      cursor.remove()
      particles.forEach((p) => p.remove())
    }
  }, [])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  const skills = [
    { name: "C", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
    { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
    { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    {
      name: "Tailwind CSS",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
    {
      name: "JavaScript",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "React Native", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Express.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
    {
      name: "PostgreSQL",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    },
    { name: "Prisma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg" },
    {
      name: "SQL",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    },
    { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    { name: "Canva", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
    { name: "Photoshop", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg" },
    { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  ]

  const projects = [
    {
      title: "Kalavedika",
      description:
        "All-in-one event management platform that streamlines event registration and administration in a single system. Provides inclusive and instant real-time email/SMS notifications, with secure authentication, user profile management, and a scalable, future-ready architecture.",
      tech: ["React", "Node.js", "PostgreSQL", "JWT"],
      link: "https://github.com/Deeksha3227/kalavedika",
      type: "GitHub",
    },
    {
      title: "AppDev (UI/UX Design)",
      description:
        "Designed a feature-rich and secure chat application offering messaging, media sharing, and calling within a personalized interface. Implemented a seamless UI/UX flow from onboarding to chats and settings, including interactive modules such as AR camera, avatar creation, and customizable chat tools.",
      tech: ["Figma", "UI/UX", "Design Systems"],
      link: "https://www.figma.com/design/qapRY0giUrvsuyRPmNSOCb/AppDev",
      type: "Figma",
    },
    {
      title: "React Native Epic Trails Design System",
      description:
        "Developed a consistent and reusable React Native design system with modular UI components and a shared visual foundation. Focused on platform-adaptive, iOS-native, and accessible design, enabling an efficient workflow with grid-based layouts, tested components, and Figma-to-React Native handoff readiness.",
      tech: ["React Native", "Design Systems", "Figma"],
      link: "https://github.com/gaureshpai/reactnativeepictrailsds",
      type: "GitHub",
    },
    {
      title: "Pothole Detection – Model Comparison",
      description:
        "Conducted a comparative study of YOLOv12 (five model variants) and ResNet-50 for pothole detection and classification using real-world road image datasets. Evaluated accuracy, precision, recall, and inference speed across models, achieving 92.8% accuracy with YOLOv12 and 98% accuracy with ResNet-50.",
      tech: ["Python", "YOLOv12", "ResNet-50", "ML"],
      link: "#",
      type: "Research",
    },
  ]

  return (
    <>
      <div className="snap-y snap-mandatory overflow-y-scroll h-screen">
        {/* Frame 1: Hero & 3D Intro */}
        <section id="hero" className="snap-start h-screen w-full relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f0a] via-[#0a0506] to-[#000000] z-0" />
          <div className="atmospheric-bg z-[1]" />
          <div className="floating-particles z-[2]" />
          <div className="absolute inset-0 z-[3] opacity-[0.02] noise-bg" />

          <div className="relative z-10 h-full flex flex-col px-8 md:px-16 py-8">
            <div className="flex-1 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="w-full md:w-[60%] flex flex-col justify-center space-y-8">
                <div>
                  <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#d4af37] mb-4 drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                    Deeksha G
                  </h1>
                  <p className="text-base md:text-lg lg:text-xl text-[#e8dcc4] font-medium leading-relaxed">
                    CSE Undergrad | Frontend Developer | UI/UX & Product Design | Full-Stack Developer
                  </p>
                </div>

                <div className="space-y-3 text-[#e8dcc4] text-sm md:text-base">
                  <p className="font-semibold text-[#20b2aa]">AJ Institute of Engineering and Technology</p>
                  <div className="flex items-center gap-3 hover:text-[#d4af37] transition-colors cursor-pointer">
                    <Mail className="w-4 h-4" />
                    <span>deeksha.g2794@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3 hover:text-[#d4af37] transition-colors cursor-pointer">
                    <Phone className="w-4 h-4" />
                    <span>9380424668</span>
                  </div>
                  <div className="flex items-center gap-3 hover:text-[#d4af37] transition-colors cursor-pointer">
                    <MapPin className="w-4 h-4" />
                    <span>Mangalore</span>
                  </div>
                  <div className="flex gap-4 pt-2">
                    <a
                      href="https://github.com/Deeksha3227"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#d4af37] transition-colors"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/deeksha-g-458a672a1/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#d4af37] transition-colors"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-[40%] h-[300px] md:h-[500px] lg:h-[600px]">
                <iframe
                  src="https://my.spline.design/genkubgreetingrobot-xEd4TzApXcvizkJmkKT2WOfD/"
                  frameBorder="0"
                  width="100%"
                  height="100%"
                  className="rounded-lg"
                />
              </div>
            </div>

            <div
              className={`grid grid-cols-2 md:grid-cols-4 gap-4 pb-8 transition-all duration-700 ${showCards ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              {[
                { label: "Skills", id: "skills" },
                { label: "Projects", id: "projects" },
                { label: "Education", id: "education" },
                { label: "Download Resume", id: "education" },
              ].map((card, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    const audio = new Audio(
                      "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBTGH0fPTgjMGHm7A7+OZSA0PVKzn8LBiHAU7k9n0yH0pBSd+zPDckD4JE2Cy6OypUxIIRp3h8r1kIQU0iNHy2INABC+Ix/DPejEGJXLF7+KVRwwQV6/m8K5gHAU+lt30x3snBCmCy/DalD0JFF+16OupUhEJR6Dh8bxjIgY2idHy14M/BCZ5yO/bkTwJE2Kz6OaoURAJSKDg8btnIgYziNLy14M+AyV7yO/bkj0KFF2z6eyoUhEJRp/g8rpkIgY2idHy14M+AyV7yO/blD0JE2Kz6eyoURAJSKDg8btnIgYziNLy14M+BC+Ix/DRejEGIXLF8OGWSQ0PV67n8K5fHAU+lt30x3snBSiCy/DblD4IFF+16OyoURAJR5/h8rxjIgU1iNLy1oE+AyZ6yO/blj0KFF+z6OypUhAKR53h8rtnIwU0iNLy14M+AyZ5yO/bkz0JFGC06OyoURAKRqDh8bxjIgY1iNLy1oI+BC+Ix/DRejEGIXLF8OGWSQ0PV67n8K5gHAU+l930x3slBSiBzPDblD4JFF+16OyoURAKSJ7h8rxjIQY1idLy1oE+BC+Ix/DRejEGInLE7+OVSAwQVq/n8K5fHAU/l930x3olBSmCzPDblD4JFF+16OypUhEKR53h8rtnIwU0iNLy14M+BC+Ix/DOejEGInLE7+OWSAwQVq/n8K5gHAU9lt30yHslBSmCzPDalj4JFF+26OyoUxEJR53h8rtnIwUziNLy14M+",
                    )
                    audio.volume = 0.3
                    audio.play().catch(() => {})

                    scrollToSection(card.id)
                  }}
                  className="nav-card group relative px-6 py-4 bg-[#1a0f0a]/80 border-2 border-[#d4af37]/40 rounded-lg hover:border-[#ffd700] hover:bg-gradient-to-r hover:from-[#d4af37]/10 hover:to-[#20b2aa]/10 transition-all duration-300 overflow-hidden backdrop-blur-sm"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                  <span className="relative z-10 text-[#e8dcc4] font-semibold text-sm md:text-base group-hover:text-[#ffd700] transition-colors">
                    {card.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 animate-bounce">
            <div className="w-6 h-10 border-2 border-[#d4af37]/50 rounded-full flex items-start justify-center p-2">
              <div className="w-1 h-3 bg-gradient-to-b from-[#ffd700] to-[#20b2aa] rounded-full animate-pulse" />
            </div>
          </div>
        </section>

        {/* Frame 2: Skills */}
        <section id="skills" className="snap-start h-screen w-full relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0506] via-[#1a0f0a] to-[#0a0506] z-0" />
          <div className="atmospheric-bg z-[1]" />
          <div className="floating-particles z-[2]" />
          <div className="absolute inset-0 z-[3] opacity-[0.02] noise-bg" />

          <div className="relative z-10 h-full flex flex-col items-center justify-center px-8 md:px-16 py-16">
            <h2 className="text-4xl md:text-6xl font-bold text-[#d4af37] mb-16 text-center drop-shadow-[0_0_30px_rgba(212,175,55,0.4)]">
              {"<SKILLS />"}
            </h2>

            <div className="relative max-w-5xl mx-auto">
              <div className="grid grid-cols-4 md:grid-cols-6 gap-8 md:gap-12 items-center justify-items-center">
                {skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="skill-hex group relative"
                    style={{
                      animation: `fadeInUp 0.6s ease-out ${idx * 0.05}s both`,
                    }}
                  >
                    <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-[#1a0f0a]/80 backdrop-blur-sm border-2 border-[#d4af37]/40 rounded-lg transition-all duration-300 group-hover:border-[#ffd700] group-hover:bg-gradient-to-br group-hover:from-[#d4af37]/10 group-hover:to-[#20b2aa]/10 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                      <img
                        src={skill.logo || "/placeholder.svg"}
                        alt={skill.name}
                        className="w-10 h-10 md:w-12 md:h-12 object-contain filter brightness-0 invert opacity-70 transition-all duration-300 group-hover:brightness-100 group-hover:invert-0 group-hover:opacity-100"
                        title={skill.name}
                      />
                    </div>
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                      <span className="text-xs text-[#d4af37] font-semibold drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]">
                        {skill.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Frame 3: Projects */}
        <section id="projects" className="snap-start h-screen w-full relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f0a] via-[#0a0506] to-[#1a0f0a] z-0" />
          <div className="atmospheric-bg z-[1]" />
          <div className="floating-particles z-[2]" />
          <div className="absolute inset-0 z-[3] opacity-[0.02] noise-bg" />

          <div className="relative z-10 h-full flex flex-col px-8 md:px-16 py-16 overflow-y-auto">
            <h2 className="text-4xl md:text-6xl font-bold text-[#d4af37] mb-12 text-center drop-shadow-[0_0_30px_rgba(212,175,55,0.4)]">
              {"<PROJECTS />"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {projects.map((project, idx) => (
                <div
                  key={idx}
                  className="group relative p-6 bg-[#1a0f0a]/80 backdrop-blur-sm border-2 border-[#d4af37]/30 rounded-lg hover:border-[#ffd700] hover:bg-gradient-to-br hover:from-[#d4af37]/5 hover:to-[#20b2aa]/5 transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.2)]"
                >
                  <h3 className="text-xl md:text-2xl font-bold text-[#d4af37] mb-3 group-hover:text-[#ffd700] transition-colors drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]">
                    {project.title}
                  </h3>
                  <p className="text-[#e8dcc4] text-sm md:text-base mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-3 py-1 bg-[#20b2aa]/20 border border-[#d4af37]/40 rounded-full text-[#d4af37] text-xs font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.link !== "#" && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#20b2aa] hover:text-[#48d1cc] font-semibold text-sm group/link"
                    >
                      <span>View on {project.type}</span>
                      <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Frame 4: Education & Certifications */}
        <section id="education" className="snap-start h-screen w-full relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0506] via-[#1a0f0a] to-[#000000] z-0" />
          <div className="atmospheric-bg z-[1]" />
          <div className="floating-particles z-[2]" />
          <div className="absolute inset-0 z-[3] opacity-[0.02] noise-bg" />

          <div className="relative z-10 h-full flex flex-col px-8 md:px-16 py-16 overflow-y-auto">
            <h2 className="text-4xl md:text-6xl font-bold text-[#d4af37] mb-12 text-center drop-shadow-[0_0_30px_rgba(212,175,55,0.4)]">
              {"<ACADEMICS & CERTIFICATIONS />"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-8">
              <div className="space-y-6">
                <h3 className="text-2xl md:text-3xl font-bold text-[#d4af37] mb-6 border-b border-[#d4af37]/30 pb-3 drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]">
                  Education
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-[#1a0f0a]/80 backdrop-blur-sm border-2 border-[#d4af37]/30 rounded-lg hover:border-[#ffd700] transition-all hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                    <h4 className="text-lg font-bold text-[#e8dcc4]">B.Tech in Computer Science Engineering</h4>
                    <p className="text-[#20b2aa] font-semibold">AJ Institute of Engineering and Technology</p>
                    <p className="text-[#e8dcc4]/70 text-sm mt-2">2023 - 2027</p>
                    <p className="text-[#d4af37] font-semibold mt-2">CGPA: 8.1 (5th Semester)</p>
                  </div>
                  <div className="p-4 bg-[#1a0f0a]/80 backdrop-blur-sm border-2 border-[#d4af37]/30 rounded-lg hover:border-[#ffd700] transition-all hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                    <h4 className="text-lg font-bold text-[#e8dcc4]">12th Grade - Science</h4>
                    <p className="text-[#20b2aa] font-semibold">State Board</p>
                    <p className="text-[#e8dcc4]/70 text-sm mt-2">2023</p>
                    <p className="text-[#d4af37] font-semibold mt-2">Percentage: 75%</p>
                  </div>
                  <div className="p-4 bg-[#1a0f0a]/80 backdrop-blur-sm border-2 border-[#d4af37]/30 rounded-lg hover:border-[#ffd700] transition-all hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                    <h4 className="text-lg font-bold text-[#e8dcc4]">10th Grade</h4>
                    <p className="text-[#20b2aa] font-semibold">CBSE Board</p>
                    <p className="text-[#e8dcc4]/70 text-sm mt-2">2021</p>
                    <p className="text-[#d4af37] font-semibold mt-2">Percentage: 89.5%</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl md:text-3xl font-bold text-[#d4af37] mb-6 border-b border-[#d4af37]/30 pb-3 drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]">
                  Certifications
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-[#1a0f0a]/80 backdrop-blur-sm border-2 border-[#d4af37]/30 rounded-lg hover:border-[#ffd700] transition-all hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                    <h4 className="text-lg font-bold text-[#e8dcc4]">Python Certificate</h4>
                    <p className="text-[#20b2aa] font-semibold">Infosys Springboard</p>
                    <p className="text-[#e8dcc4]/70 text-sm mt-2">
                      Comprehensive Python programming certification covering fundamentals and advanced concepts
                    </p>
                  </div>
                  <div className="p-4 bg-[#1a0f0a]/80 backdrop-blur-sm border-2 border-[#d4af37]/30 rounded-lg hover:border-[#ffd700] transition-all hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                    <h4 className="text-lg font-bold text-[#e8dcc4]">Java Programming</h4>
                    <p className="text-[#20b2aa] font-semibold">Infosys Springboard</p>
                    <p className="text-[#e8dcc4]/70 text-sm mt-2">
                      Advanced Java programming certification with focus on OOP principles
                    </p>
                  </div>
                  <div className="p-4 bg-[#1a0f0a]/80 backdrop-blur-sm border-2 border-[#d4af37]/30 rounded-lg hover:border-[#ffd700] transition-all hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                    <h4 className="text-lg font-bold text-[#e8dcc4]">Microsoft Data Analysis</h4>
                    <p className="text-[#20b2aa] font-semibold">Microsoft</p>
                    <p className="text-[#e8dcc4]/70 text-sm mt-2">
                      Data analysis and visualization using Microsoft tools and technologies
                    </p>
                  </div>
                  <div className="p-4 bg-[#1a0f0a]/80 backdrop-blur-sm border-2 border-[#d4af37]/30 rounded-lg hover:border-[#ffd700] transition-all hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                    <h4 className="text-lg font-bold text-[#e8dcc4]">Azure AI Innovation 2025</h4>
                    <p className="text-[#20b2aa] font-semibold">Microsoft Azure</p>
                    <p className="text-[#e8dcc4]/70 text-sm mt-2">
                      Latest AI and machine learning innovations on the Azure platform
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
