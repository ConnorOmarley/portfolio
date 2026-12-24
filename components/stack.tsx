"use client"

import Image from 'next/image'
import { BookOpen, CheckCircle2 } from 'lucide-react'

interface Tech {
  name: string
  color: string
  icon?: string
}

const usedInProjects: Tech[] = [
  { name: 'JavaScript', color: '#F7DF1E', icon: '/icons/javascript.svg' },
  { name: 'HTML5', color: '#E34F26', icon: '/icons/html5.svg' },
  { name: 'CSS3', color: '#1572B6', icon: '/icons/css3.svg' },
  { name: 'PHP', color: '#777BB4', icon: '/icons/php.svg' },
  { name: 'Node.js', color: '#339933', icon: '/icons/nodejs.svg' },
  { name: 'Express', color: '#ffffff', icon: '/icons/express.svg' },
  { name: 'MySQL', color: '#4479A1', icon: '/icons/mysql.svg' },
  { name: 'SQLite', color: '#0b7fcc', icon: '/icons/sqlite.svg' },
  { name: 'Figma', color: '#F24E1E', icon: '/icons/figma.svg' },
]

const studying: Tech[] = [
  { name: 'Python', color: '#3776AB', icon: '/icons/python.svg' },
  { name: 'MySQL', color: '#4479A1', icon: '/icons/mysql.svg' },
  { name: 'Docker', color: '#2496ED', icon: '/icons/docker.svg' },
  { name: 'Git e GitHub', color: '#F05032', icon: '/icons/git.svg' },
]

function TechCard({ tech }: { tech: Tech }) {
  return (
    <div className="glass-card rounded-xl p-4 flex flex-col items-center justify-center aspect-square glow-hover transition-all duration-300 group">
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-110"
        style={{ backgroundColor: `${tech.color}18` }}
      >
        {tech.icon && (
          <Image
            src={tech.icon}
            alt={tech.name}
            width={30}
            height={30}
            className="object-contain"
          />
        )}
      </div>
      <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors text-center">
        {tech.name}
      </span>
    </div>
  )
}

export function Stack() {
  return (
    <section id="stack" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent font-mono text-sm mb-4 block">
            {'// Stack'}
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            Tecnologias que{' '}
            <span className="gradient-text">uso e estudo</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ferramentas que já utilizei em projetos reais e assuntos que estou estudando no momento.
          </p>
        </div>

        {/* Uso em projetos */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <CheckCircle2 size={20} className="text-accent" />
            <h3 className="text-xl font-semibold" style={{ fontFamily: 'var(--font-syne)' }}>
              Uso em projetos
            </h3>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
            {usedInProjects.map((tech) => (
              <TechCard key={tech.name} tech={tech} />
            ))}
          </div>
        </div>

        {/* Estudando agora */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <BookOpen size={20} className="text-accent" />
            <h3 className="text-xl font-semibold" style={{ fontFamily: 'var(--font-syne)' }}>
              Estudando agora
            </h3>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
            {studying.map((tech) => (
              <TechCard key={tech.name} tech={tech} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
