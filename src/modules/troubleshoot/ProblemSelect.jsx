import React, { useState } from 'react'
import { useTroubleshootContext } from '@/context/TroubleshootContext'
import { Heading, Paragraph } from '@/shared/components/typography/Typography'
import { Card, CardHeader, CardTitle } from '@/shared/components/cards/Card'
import { SlideIn } from '@/shared/components/animations/SlideIn'
import { AlertTriangle, ArrowRight, Search, Activity, HelpCircle } from 'lucide-react'

export default function ProblemSelectPage() {
  const { selectedMachine, troubleshootingData, selectProblem } = useTroubleshootContext()
  const [search, setSearch] = useState('')

  // Filter problems applicable to the selected model AND search query
  const filteredProblems = troubleshootingData.filter((problem) => {
    const isApplicable = problem.applicableTo.includes(selectedMachine)
    const matchesSearch = problem.observation.toLowerCase().includes(search.toLowerCase()) ||
                          problem.categories.some(cat => cat.type.toLowerCase().includes(search.toLowerCase()))
    
    return isApplicable && matchesSearch
  })

  // Helper to get total potential causes
  const getIssuesCount = (problem) => {
    return problem.categories.reduce((acc, cat) => acc + cat.issues.length, 0)
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="space-y-2 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-450 border border-blue-100 dark:border-blue-900/40 text-xs font-mono font-bold uppercase mb-2">
          Active Unit: FUTech {selectedMachine}
        </div>
        <Heading level={2} className="text-slate-900 dark:text-white font-bold tracking-tight">
          Step 2: Select Fault Observation
        </Heading>
        <Paragraph size="base" className="text-slate-500 dark:text-slate-400 max-w-2xl">
          Choose the observed symptom or alarm reporting on the moulding machine to begin the guided inspection.
        </Paragraph>
      </div>

      {/* Search panel */}
      <div className="relative max-w-md mx-auto sm:mx-0">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
          <Search className="h-4 w-4" />
        </div>
        <input
          type="text"
          placeholder="Search observations or categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-950 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 shadow-sm transition-all"
        />
      </div>

      {/* Grid of problems */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProblems.length > 0 ? (
          filteredProblems.map((problem, index) => {
            const issuesCount = getIssuesCount(problem)
            return (
              <SlideIn key={problem.id} direction="up" delay={index * 0.04}>
                <button
                  onClick={() => selectProblem(problem.id)}
                  className="w-full text-left focus:outline-none focus:ring-2 focus:ring-blue-600 rounded-xl block group"
                >
                  <Card variant="interactive" className="h-full border border-slate-200/85 dark:border-slate-850 bg-white dark:bg-slate-900 transition-all hover:shadow-sm">
                    <CardHeader className="p-5 md:p-6 space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <CardTitle className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {problem.observation}
                          </CardTitle>
                          <div className="flex items-center gap-1.5 text-[11px] text-slate-450 dark:text-slate-450 font-mono">
                            <Activity className="h-3 w-3" />
                            <span>{issuesCount} Identified Potential {issuesCount === 1 ? 'Cause' : 'Causes'}</span>
                          </div>
                        </div>
                        <div className="p-2.5 bg-yellow-50 dark:bg-yellow-950/20 text-yellow-650 dark:text-yellow-450 border border-yellow-100 dark:border-yellow-900/40 rounded-lg">
                          <AlertTriangle className="h-4.5 w-4.5" />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {problem.categories.map((cat, i) => (
                          <span 
                            key={i} 
                            className="text-[9px] font-mono font-bold tracking-wider uppercase px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800/50"
                          >
                            {cat.type.replace(' Checks', '')}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 pt-3 border-t border-slate-100 dark:border-slate-800 transition-colors">
                        <span className="flex items-center gap-1 text-[10px] font-mono">
                          <HelpCircle className="h-3.5 w-3.5" />
                          <span>START FAULT CHECKLIST</span>
                        </span>
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardHeader>
                  </Card>
                </button>
              </SlideIn>
            )
          })
        ) : (
          <div className="col-span-full py-16 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900/40">
            <Paragraph className="text-slate-400 dark:text-slate-500">
              No matching fault symptoms found for {selectedMachine} series.
            </Paragraph>
          </div>
        )}
      </div>
    </div>
  )
}
