"use client"

import { Award, CheckCircle2, ExternalLink } from 'lucide-react'

interface Certification {
  credentialUrl?: string
  title: string
  issuer: string
  label: string
  dateLabel?: string
  date?: string
  expiresAt?: string
  hours?: number
  description: string
  color: string
}

const certifications: Certification[] = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    label: 'Certificado',
    date: '20/12/2026',
    expiresAt: '20/12/2029',
    credentialUrl: 'https://www.credly.com/badges/977b1e60-656c-4c9f-ab81-8a462aa7b8d8/public_url',
    hours: 344,
    description: 'Certificação de nível fundamental que valida o conhecimento dos conceitos essenciais de cloud computing e dos serviços da AWS.',
    color: '#FF9900',
  },
  {
    title: 'AWS re/Start Graduate',
    issuer: 'Amazon Web Services Training and Certification · Instituto Aliança com o Adolescente',
    label: 'Concluído',
    dateLabel: 'Concluído em',
    date: '23/10/2026',
    credentialUrl: 'https://www.credly.com/badges/edc0a699-f76d-42cd-b9a8-3d1f4cd9528e/public_url',
    hours: 335,
    description: 'Programa de formação em computação em nuvem com laboratórios práticos, concluído em out. de 2026. Curso de extensão universitária certificado pela Universidade Estadual do Ceará (UECE).',
    color: '#FF9900',
  },
]

// Cursos curtos concluídos na plataforma AWS Skill Builder (todos em português)
const awsCourses = [
  'Exploring Artificial Intelligence Use Cases and Applications',
  'Fundamentals of Machine Learning and Artificial Intelligence',
  'Introduction to Generative AI - Art of the Possible',
  'Planning a Generative AI Project',
  'Responsible Artificial Intelligence Practices',
  'Developing Machine Learning Solutions',
  'Developing Generative Artificial Intelligence Solutions',
  'Essentials of Prompt Engineering',
  'Foundations of Prompt Engineering',
  'Amazon Bedrock Getting Started',
  'Optimizing Foundation Models',
  'Security, Compliance, and Governance for AI Solutions',
]

export function Certifications() {
  return (
    <section id="certificacoes" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent font-mono text-sm mb-4 block">
            {'// Certificações'}
          </span>
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            Aprendizado{' '}
            <span className="gradient-text">contínuo</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Certificações e cursos que concluí e que estou realizando para me manter atualizado.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="max-w-2xl mx-auto space-y-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="glass-card rounded-xl p-6 md:p-8 glow-hover transition-all duration-300"
            >
              <div className="flex items-start gap-6">
                {/* Badge Icon */}
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${cert.color}20` }}
                >
                  <Award size={32} style={{ color: cert.color }} />
                </div>

                {/* Content */}
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-foreground">
                      {cert.title}
                    </h3>
                    <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full flex items-center gap-1">
                      <CheckCircle2 size={12} />
                      {cert.label}
                    </span>
                  </div>
                  
                  <p className="text-accent text-sm mb-3">{cert.issuer}</p>
                  <p className="text-muted-foreground text-sm mb-4">{cert.description}</p>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground mb-3">
                    {cert.date && <span>{cert.dateLabel ?? 'Aprovado em'} {cert.date}</span>}
                    {cert.expiresAt && <span>Válida até {cert.expiresAt}</span>}
                    {cert.hours && <span>{cert.hours}h de preparação</span>}
                  </div>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-md border border-accent/50 text-accent text-sm font-medium hover:bg-accent/10 transition-colors"
                    >
                      <ExternalLink size={16} />
                      Ver certificado
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Cursos curtos AWS Skill Builder */}
          <div className="glass-card rounded-xl p-6 md:p-8 glow-hover transition-all duration-300">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-xl font-bold text-foreground">
                Cursos AWS Skill Builder
              </h3>
              <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full flex items-center gap-1">
                <CheckCircle2 size={12} />
                {awsCourses.length} concluídos
              </span>
            </div>
            <p className="text-accent text-sm mb-3">Amazon Web Services · cursos em português</p>
            <p className="text-muted-foreground text-sm mb-4">
              Cursos curtos de inteligência artificial, aprendizado de máquina e engenharia de prompts.
            </p>
            <div className="flex flex-wrap gap-2">
              {awsCourses.map((course) => (
                <span
                  key={course}
                  className="px-2 py-1 bg-secondary rounded text-xs text-muted-foreground"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
