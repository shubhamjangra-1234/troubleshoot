import React, { useState } from 'react'
import { useTroubleshootContext } from '@/context/TroubleshootContext'
import { Heading, Paragraph } from '@/shared/components/typography/Typography'
import { Card, CardHeader, CardTitle, CardDescription } from '@/shared/components/cards/Card'
import { SlideIn } from '@/shared/components/animations/SlideIn'
import { ArrowRight, Cpu, Settings, Search, ShieldCheck } from 'lucide-react'

export default function MachineSelectPage() {
  const { machineModels, MACHINE_MODEL_DETAILS, selectMachine } = useTroubleshootContext()
  const [search, setSearch] = useState('')

  const filteredModels = machineModels.filter((model) => {
    const details = MACHINE_MODEL_DETAILS[model]
    return (
      model.toLowerCase().includes(search.toLowerCase()) ||
      details.type.toLowerCase().includes(search.toLowerCase()) ||
      details.description.toLowerCase().includes(search.toLowerCase())
    )
  })

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="space-y-3 text-center sm:text-left">
        <Heading level={2} className="text-slate-900 dark:text-white font-bold tracking-tight">
          Step 1: Select Active Machine Series
        </Heading>
        <Paragraph size="base" className="text-slate-500 dark:text-slate-400 max-w-2xl">
          Identify which injection moulding unit series is currently reporting defects or cycle telemetry deviations.
        </Paragraph>
      </div>

      {/* Search panel */}
      <div className="relative max-w-md mx-auto sm:mx-0">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
          <Search className="h-4 w-4" />
        </div>
        <input
          type="text"
          placeholder="Search by series name, technology, or specs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-950 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 shadow-sm transition-all"
        />
      </div>

      {/* Machine Model Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredModels.length > 0 ? (
          filteredModels.map((model, index) => {
            const details = MACHINE_MODEL_DETAILS[model]
            const Icon = model === 'Forza' ? Settings : Cpu

            return (
              <SlideIn key={model} direction="up" delay={index * 0.1}>
                <button
                  onClick={() => selectMachine(model)}
                  className="w-full text-left focus:outline-none focus:ring-2 focus:ring-blue-600 rounded-xl block group"
                >
                  <Card variant="interactive" className="h-full border border-slate-200/80 dark:border-slate-850 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="p-6 md:p-8 space-y-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-300 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/40 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="text-[10px] font-mono font-bold uppercase px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-350 border border-slate-250 dark:border-slate-750">
                          {model === 'Forza' ? 'Toggle Hydraulic' : 'All-Electric Precision'}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <CardTitle className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          FUTech {details.name}
                        </CardTitle>
                        <Paragraph size="sm" className="text-slate-500 dark:text-slate-450 line-clamp-3">
                          {details.description}
                        </Paragraph>
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block font-mono">
                            Engineering Specs
                          </span>
                          <span className="text-xs text-slate-700 dark:text-slate-300 font-mono font-medium block">
                            {details.specs}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs text-emerald-600 dark:text-emerald-500 font-mono pt-2">
                          <div className="flex items-center gap-1.5">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span>DIAGNOSTIC CHANNEL ACTIVE</span>
                          </div>
                          <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold group-hover:translate-x-1 transition-transform">
                            <span>Open Run</span>
                            <ArrowRight className="h-3 w-3" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </button>
              </SlideIn>
            )
          })
        ) : (
          <div className="col-span-full py-12 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
            <Paragraph className="text-slate-400 dark:text-slate-500">
              No machine series matches the active search.
            </Paragraph>
          </div>
        )}
      </div>
    </div>
  )
}
