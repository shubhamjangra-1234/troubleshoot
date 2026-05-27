import React from 'react'
import { SectionContainer } from '@/shared/components/wrappers/SectionContainer'
import { Heading, Paragraph } from '@/shared/components/typography/Typography'
import { Card, CardHeader, CardTitle, CardDescription } from '@/shared/components/cards/Card'
import { Badge } from '@/shared/components/feedback/Badge'
import { SlideIn } from '@/shared/components/animations/SlideIn'
import { AlertCircle, ChevronRight } from 'lucide-react'

const PROBLEMS = [
  {
    id: 'mould-not-opening',
    title: 'Mould Not Opening',
    category: 'Clamping System',
    preview: 'Clamping piston stuck, limit switch fault, or proportional valve pressure setpoint failure during eject stroke.',
    severity: 'danger',
  },
  {
    id: 'charging-not-happening',
    title: 'Charging Not Happening',
    category: 'Injection System',
    preview: 'Screw motor torque limitation, back-pressure setpoint anomaly, or nozzle temperature cold-slug blockage.',
    severity: 'danger',
  },
  {
    id: 'clamp-opening-jerks',
    title: 'Clamp Opening Jerks',
    category: 'Hydraulic Control',
    preview: 'Non-linear ramp settings on proportional flow valves or hydraulic oil contamination in clamp pistons.',
    severity: 'warning',
  },
  {
    id: 'high-locking-time',
    title: 'High Locking Time',
    category: 'Process Cycle',
    preview: 'Toggle mechanism lubrication deficiency, slow clamping speed setpoint, or mould safety safety sensor delay.',
    severity: 'warning',
  },
  {
    id: 'pressure-issues',
    title: 'System Pressure Instabilities',
    category: 'Pump & Manifold',
    preview: 'Proportional relief valve bypass leakage, oil aeration, or main pump motor coupling misalignment.',
    severity: 'danger',
  },
  {
    id: 'heating-issues',
    title: 'Barrel Heating Zones Deviation',
    category: 'Heating Barrel',
    preview: 'Thermocouple open-circuit fault, SSR failure, or heater band burnt out causing localized cold spots.',
    severity: 'warning',
  },
]

export default function CommonProblemsSection() {
  return (
    <SectionContainer bg="transparent" padding="md" id="problems">
      {/* Section headers */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <SlideIn direction="up">
          <div className="text-xs font-mono font-bold text-blue-650 uppercase tracking-wider">
            Defect Registry
          </div>
        </SlideIn>
        <SlideIn direction="up" delay={0.1}>
          <Heading level={2} className="text-center">Common Process & Hardware Faults</Heading>
        </SlideIn>
        <SlideIn direction="up" delay={0.15}>
          <Paragraph size="base" className="text-center text-slate-600">
            A comprehensive database of diagnostic checklists corresponding to common hydraulic, thermal, and mechanical anomalies encountered during injection runs.
          </Paragraph>
        </SlideIn>
      </div>

      {/* Grid of problem cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROBLEMS.map((prob, index) => (
          <SlideIn key={prob.id} direction="up" delay={index * 0.06}>
            <Card variant="default" className="hover:border-slate-350 dark:hover:border-slate-700 hover:shadow-industrial-md group transition-all duration-300">
              <CardHeader className="space-y-4">
                {/* Header line with Category and Severity Badges */}
                <div className="flex items-center justify-between">
                  <Badge variant="outline">{prob.category}</Badge>
                  <Badge variant={prob.severity === 'danger' ? 'danger' : 'warning'}>
                    {prob.severity === 'danger' ? 'CRITICAL' : 'WARNING'}
                  </Badge>
                </div>

                {/* Problem Title */}
                <CardTitle className="text-base flex items-center gap-2 group-hover:text-blue-600 transition-colors duration-300">
                  <AlertCircle className="h-4.5 w-4.5 text-slate-400 group-hover:text-blue-500 transition-colors duration-300" />
                  {prob.title}
                </CardTitle>

                {/* Short preview text */}
                <CardDescription className="leading-relaxed text-slate-550 min-h-[48px]">
                  {prob.preview}
                </CardDescription>

                {/* Expandable feel link */}
                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-500 group-hover:text-blue-600 transition-colors pt-2 border-t border-slate-50 dark:border-slate-850">
                  <span>ACCESS FAULT CHECKLIST</span>
                  <ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardHeader>
            </Card>
          </SlideIn>
        ))}
      </div>
    </SectionContainer>
  )
}
