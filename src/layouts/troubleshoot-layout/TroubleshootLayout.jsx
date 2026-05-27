import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ROUTES } from '@/routes/route-paths'
import { ArrowLeft, XCircle, LifeBuoy } from 'lucide-react'
import { Button } from '@/shared/components/buttons/Button'
import { useTroubleshootContext } from '@/context/TroubleshootContext'

/**
 * Troubleshoot Layout provides a focused, distraction-free environment for 
 * resolving machine issues.
 * Displays diagnostic status headers, progress steps indicators, and safety navigation.
 */
export default function TroubleshootLayout({ children }) {
  return (
    <TroubleshootLayoutContent>
      {children}
    </TroubleshootLayoutContent>
  )
}

function TroubleshootLayoutContent({ children }) {
  const navigate = useNavigate()
  const { 
    selectedMachine, 
    selectedProblem, 
    activeCategoryIndex, 
    completedChecks, 
    sessionResolved, 
    resetSession,
    restartSession
  } = useTroubleshootContext()

  // Dynamic progress calculator based entirely on state
  const getProgress = () => {
    if (!selectedMachine) return 0
    if (!selectedProblem) return 25
    if (sessionResolved) return 100
    
    const activeCategory = selectedProblem.categories?.[activeCategoryIndex]
    if (!activeCategory) return 50
    
    let totalChecks = 0
    let checkedCount = 0
    
    activeCategory.issues.forEach((issue, issueIdx) => {
      issue.diagnosticChecks.forEach((_, checkIdx) => {
        totalChecks++
        if (completedChecks[`${activeCategoryIndex}_${issueIdx}_${checkIdx}`]) {
          checkedCount++
        }
      })
    })
    
    if (totalChecks === 0) return 50
    // Scale checks from 50% to 90%
    return Math.min(90, Math.round(50 + (checkedCount / totalChecks) * 40))
  }

  const handleHeaderBack = () => {
    if (selectedProblem) {
      restartSession() // Go back to problem select
    } else if (selectedMachine) {
      resetSession() // Go back to machine select (and clear machine status)
    } else {
      navigate(ROUTES.LANDING)
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      {/* Distraction-free diagnosis header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handleHeaderBack}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Go Back"
            >
              <ArrowLeft className="h-4.5 w-4.5" />
            </button>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-blue-600 font-mono uppercase tracking-wider">
                {selectedMachine ? `${selectedMachine} Series Clamping Unit` : 'Active Session'}
              </span>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-none mt-0.5">
                {selectedProblem ? selectedProblem.observation : 'Injection Moulding Diagnostic Run'}
              </span>
            </div>
          </div>

          {/* Diagnostic progress indicator */}
          <div className="hidden md:flex items-center gap-4 w-1/3">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 font-mono min-w-[80px] text-right">
              {getProgress()}% Complete
            </span>
            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-blue-600 h-1.5 rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${getProgress()}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              iconLeft={LifeBuoy}
              className="hidden sm:inline-flex text-xs"
              onClick={() => navigate(ROUTES.LANDING)}
            >
              System Manual
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-red-650 hover:bg-red-50 dark:hover:bg-red-950/20"
              onClick={resetSession}
            >
              Abort Run
            </Button>
          </div>
        </div>
      </header>

      {/* Centered wizard container */}
      <main className="flex-1 w-full flex justify-center py-10">
        <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  )
}
