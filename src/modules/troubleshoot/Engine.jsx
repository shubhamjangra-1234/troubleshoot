import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { ROUTES } from '@/routes/route-paths'
import { useTroubleshootContext } from '@/context/TroubleshootContext'
import { Heading, Paragraph } from '@/shared/components/typography/Typography'
import { Button } from '@/shared/components/buttons/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/cards/Card'
import { 
  CheckCircle2, 
  ArrowLeft, 
  AlertTriangle, 
  Activity, 
  CheckSquare, 
  Printer, 
  AlertCircle,
  FileText,
  Hammer,
  TrendingUp,
  Flame,
  Zap,
  Wrench,
  ShieldCheck
} from 'lucide-react'

export default function TroubleshootEnginePage() {
  const {
    selectedMachine,
    selectedProblem,
    activeCategoryIndex,
    activeIssueIndex,
    completedChecks,
    sessionResolved,
    telemetry,
    setActiveCategoryIndex,
    setActiveIssueIndex,
    toggleCheck,
    resolveSession,
    restartSession,
    resetSession
  } = useTroubleshootContext()

  // Safeguard: Redirect if user hasn't selected a machine or problem
  if (!selectedMachine) {
    return <Navigate to="/" replace />
  }
  if (!selectedProblem) {
    return <Navigate to="/troubleshoot" replace />
  }

  const handlePrint = () => {
    window.print()
  }

  // Get active category details
  const activeCategory = selectedProblem.categories[activeCategoryIndex]

  // Check if all checks for a specific issue are completed
  const isIssueChecksCompleted = (catIdx, issueIdx, issue) => {
    return issue.diagnosticChecks.every((_, checkIdx) => 
      completedChecks[`${catIdx}_${issueIdx}_${checkIdx}`]
    )
  }

  // Helper to determine if a telemetry value is out of limits
  const isOutOfLimits = (key, value) => {
    switch (key) {
      case 'system_pressure':
        return value < 50.0 || value > 190.0
      case 'clamping_force':
        return value < 100.0
      case 'lube_pressure':
        return value < 8.0
      case 'barrel_temp_4':
        return value > 260.0
      case 'scale_voltage':
        return value < 1.0 || value > 11.0
      case 'earthing_resistance':
        return value > 1.0
      case 'decompression_pressure':
        return value < 2.0
      default:
        return false
    }
  }

  // Render the print-only report
  const renderPrintReport = () => {
    return (
      <div className="hidden print:block p-8 space-y-6 text-black bg-white">
        <div className="border-b-2 border-slate-900 pb-4">
          <h1 className="text-2xl font-bold uppercase tracking-tight">FUTech Machinery Pvt. Ltd.</h1>
          <p className="text-sm font-mono text-slate-500">Service Diagnosis Log • v1.0.0</p>
        </div>
        <div className="grid grid-cols-2 gap-4 text-xs font-mono">
          <div><strong>Machine model:</strong> FUTech {selectedMachine} Series</div>
          <div><strong>Fault symptom:</strong> {selectedProblem.observation}</div>
          <div><strong>Date:</strong> {new Date().toLocaleDateString()}</div>
          <div><strong>Status:</strong> {sessionResolved ? 'RESOLVED' : 'INCOMPLETE'}</div>
        </div>

        <div className="space-y-4 pt-4">
          <h2 className="text-lg font-bold border-b border-slate-350 pb-1">Diagnostic Checks Checklist</h2>
          {selectedProblem.categories.map((cat, catIdx) => (
            <div key={catIdx} className="space-y-2">
              <h3 className="text-sm font-bold uppercase text-slate-700">{cat.type}</h3>
              {cat.issues.map((issue, issueIdx) => (
                <div key={issueIdx} className="pl-4 space-y-1">
                  <div className="text-xs font-semibold">Possible Cause: {issue.possibleCause}</div>
                  <ul className="list-disc pl-5 text-xs space-y-1">
                    {issue.diagnosticChecks.map((check, checkIdx) => {
                      const checked = completedChecks[`${catIdx}_${issueIdx}_${checkIdx}`]
                      return (
                        <li key={checkIdx} className={checked ? 'line-through text-slate-500' : ''}>
                          [{checked ? '✓' : ' '}] {check}
                        </li>
                      )
                    })}
                  </ul>
                  {isIssueChecksCompleted(catIdx, issueIdx, issue) && (
                    <div className="mt-1 p-2 bg-slate-100 rounded text-[11px]">
                      <strong>Corrective Resolution:</strong> {issue.resolution.join(', ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    )
  }

  // 1. RESOLVED SUCCESS STATE
  if (sessionResolved) {
    return (
      <>
        {renderPrintReport()}
        <div className="max-w-3xl mx-auto space-y-6 print:hidden">
          <Card className="border-2 border-slate-900 dark:border-slate-800 shadow-industrial-lg bg-white dark:bg-slate-900/60 overflow-hidden">
            <div className="bg-emerald-600 dark:bg-emerald-700 text-white px-6 py-6 flex flex-col items-center text-center space-y-2">
              <div className="p-3 bg-emerald-500 rounded-full text-white animate-bounce">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <Heading level={2} className="text-white text-xl font-bold tracking-tight uppercase">
                Diagnostic Protocol Solved
              </Heading>
              <Paragraph className="text-emerald-100 text-sm max-w-md">
                Service log completed successfully. The machine issues have been audited and corrected.
              </Paragraph>
            </div>

            <CardContent className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-slate-150 dark:border-slate-800 pb-6 text-sm">
                <div className="space-y-1 font-mono">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Target Unit</span>
                  <span className="font-bold text-slate-805 dark:text-slate-205">FUTech {selectedMachine}</span>
                </div>
                <div className="space-y-1 font-mono">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Observation Symptom</span>
                  <span className="font-bold text-slate-805 dark:text-slate-205">{selectedProblem.observation}</span>
                </div>
              </div>

              <div className="space-y-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block font-mono">
                  Performed Audit Summary
                </span>
                <div className="space-y-3">
                  {selectedProblem.categories.map((cat, catIdx) => (
                    <div key={catIdx} className="space-y-2">
                      <span className="text-xs font-bold text-blue-600 font-mono uppercase tracking-wide">
                        {cat.type}
                      </span>
                      <div className="space-y-2 pl-4">
                        {cat.issues.map((issue, issueIdx) => {
                          const completed = isIssueChecksCompleted(catIdx, issueIdx, issue)
                          const hasAnyCheck = issue.diagnosticChecks.some((_, checkIdx) => 
                            completedChecks[`${catIdx}_${issueIdx}_${checkIdx}`]
                          )
                          const isSelectedIssue = catIdx === activeCategoryIndex && (activeIssueIndex === null || issueIdx === activeIssueIndex)
                          const hasAnyChecksOverall = Object.values(completedChecks).some(Boolean)
                          const shouldShow = completed || hasAnyCheck || isSelectedIssue || !hasAnyChecksOverall

                          if (!shouldShow) return null
                          return (
                            <div key={issueIdx} className="bg-slate-50 dark:bg-slate-950 p-4 rounded-lg border border-slate-200/50 dark:border-slate-800/80 space-y-2">
                              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block font-mono">
                                CAUSE: {issue.possibleCause}
                              </span>
                              <div className="space-y-1.5 pl-3 border-l-2 border-slate-300 dark:border-slate-700">
                                {issue.resolution.map((step, idx) => (
                                  <Paragraph key={idx} size="xs" className="text-slate-600 dark:text-slate-400">
                                    • {step}
                                  </Paragraph>
                                ))}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>

            <div className="border-t border-slate-100 dark:border-slate-800 p-6 bg-slate-50/50 dark:bg-slate-900/30 flex justify-between gap-4 flex-wrap">
              <Button
                variant="outline"
                iconLeft={Printer}
                onClick={handlePrint}
                className="text-xs"
              >
                Print Sign-off Sheet
              </Button>
              <Button
                variant="primary"
                onClick={resetSession}
                className="text-xs"
              >
                Close Diagnostic Run
              </Button>
            </div>
          </Card>
        </div>
      </>
    )
  }

  // Category types list
  const categoryTypes = selectedProblem.categories.map(cat => cat.type)

  return (
    <>
      {renderPrintReport()}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start print:hidden">
        
        {/* LEFT PANEL: Live PLC Telemetry Stream Monitor */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 dark:bg-slate-950 border border-slate-800 rounded-xl shadow-lg p-5 space-y-5 font-mono">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Activity className="h-4.5 w-4.5 text-blue-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-300 tracking-wider uppercase">
                  PLC telemetry
                </span>
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase">
                {selectedMachine} series
              </span>
            </div>

            {/* Simulated Live Variables Display */}
            <div className="space-y-4">
              
              {/* Hydraulic System Pressure */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 uppercase font-semibold">Sys Pressure</span>
                  <span className={`font-bold ${isOutOfLimits('system_pressure', telemetry.system_pressure) ? 'text-amber-500 animate-pulse' : 'text-slate-350'}`}>
                    {telemetry.system_pressure} bar
                  </span>
                </div>
                <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                  <div 
                    className={`h-1 transition-all duration-300 ${isOutOfLimits('system_pressure', telemetry.system_pressure) ? 'bg-amber-500' : 'bg-blue-650'}`} 
                    style={{ width: `${Math.min(100, (telemetry.system_pressure / 210) * 100)}%` }} 
                  />
                </div>
              </div>

              {/* Clamping Force */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 uppercase font-semibold">Clamp Force</span>
                  <span className={`font-bold ${isOutOfLimits('clamping_force', telemetry.clamping_force) ? 'text-red-500 animate-pulse' : 'text-slate-350'}`}>
                    {telemetry.clamping_force} kN
                  </span>
                </div>
                <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                  <div 
                    className={`h-1 transition-all duration-300 ${isOutOfLimits('clamping_force', telemetry.clamping_force) ? 'bg-red-500' : 'bg-blue-650'}`} 
                    style={{ width: `${Math.min(100, (telemetry.clamping_force / 450) * 100)}%` }} 
                  />
                </div>
              </div>

              {/* Lube Oil Pressure */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 uppercase font-semibold">Lube Pressure</span>
                  <span className={`font-bold ${isOutOfLimits('lube_pressure', telemetry.lube_pressure) ? 'text-amber-500 animate-pulse' : 'text-slate-350'}`}>
                    {telemetry.lube_pressure} bar
                  </span>
                </div>
                <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                  <div 
                    className={`h-1 transition-all duration-300 ${isOutOfLimits('lube_pressure', telemetry.lube_pressure) ? 'bg-amber-500' : 'bg-emerald-650'}`} 
                    style={{ width: `${Math.min(100, (telemetry.lube_pressure / 35) * 100)}%` }} 
                  />
                </div>
              </div>

              {/* Barrel Nozzle Temp */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 uppercase font-semibold">Nozzle Temp</span>
                  <span className={`font-bold ${isOutOfLimits('barrel_temp_4', telemetry.barrel_temp_4) ? 'text-red-500 animate-pulse' : 'text-slate-350'}`}>
                    {telemetry.barrel_temp_4} °C
                  </span>
                </div>
                <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                  <div 
                    className={`h-1 transition-all duration-300 ${isOutOfLimits('barrel_temp_4', telemetry.barrel_temp_4) ? 'bg-red-500' : 'bg-blue-650'}`} 
                    style={{ width: `${Math.min(100, (telemetry.barrel_temp_4 / 300) * 100)}%` }} 
                  />
                </div>
              </div>

              {/* Linear Scale Voltage */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 uppercase font-semibold">Scale Voltage</span>
                  <span className={`font-bold ${isOutOfLimits('scale_voltage', telemetry.scale_voltage) ? 'text-amber-500 animate-pulse' : 'text-slate-350'}`}>
                    {telemetry.scale_voltage} V
                  </span>
                </div>
                <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                  <div 
                    className={`h-1 transition-all duration-300 ${isOutOfLimits('scale_voltage', telemetry.scale_voltage) ? 'bg-amber-500' : 'bg-blue-650'}`} 
                    style={{ width: `${Math.min(100, (telemetry.scale_voltage / 12) * 100)}%` }} 
                  />
                </div>
              </div>

              {/* Ground Resistance */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 uppercase font-semibold">Ground Impedance</span>
                  <span className={`font-bold ${isOutOfLimits('earthing_resistance', telemetry.earthing_resistance) ? 'text-red-500 animate-pulse' : 'text-slate-350'}`}>
                    {telemetry.earthing_resistance} Ω
                  </span>
                </div>
                <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                  <div 
                    className={`h-1 transition-all duration-300 ${isOutOfLimits('earthing_resistance', telemetry.earthing_resistance) ? 'bg-red-500' : 'bg-emerald-650'}`} 
                    style={{ width: `${Math.min(100, (telemetry.earthing_resistance / 1.5) * 100)}%` }} 
                  />
                </div>
              </div>
            </div>

            {/* Alarms and Interlocks */}
            <div className="pt-4 border-t border-slate-800 space-y-2">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                PLC Interlocks
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
                <div className="flex items-center gap-1.5 p-1.5 bg-slate-850 rounded border border-slate-800">
                  <span className={`h-1.5 w-1.5 rounded-full ${telemetry.oil_foaming === 1 ? 'bg-red-500 animate-ping' : 'bg-emerald-500'}`} />
                  <span className="text-slate-400">OIL_FOAM_ALM</span>
                </div>
                <div className="flex items-center gap-1.5 p-1.5 bg-slate-850 rounded border border-slate-800">
                  <span className={`h-1.5 w-1.5 rounded-full ${telemetry.sensor_signal === 0 ? 'bg-red-500 animate-ping' : 'bg-emerald-500'}`} />
                  <span className="text-slate-400">PROX_SENSOR</span>
                </div>
              </div>
            </div>

            {/* High Tech Diagnostics Advisory */}
            <div className="p-3 bg-blue-950/20 border border-blue-900/30 rounded-lg flex gap-2 text-[10px] leading-normal text-blue-400 font-sans">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>Sensors are fed from live PLC bus. Red tags indicate values out of limit thresholds, pointing to potential failure channels.</span>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Guided Category checklists and Causes */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="border border-slate-205 dark:border-slate-850 bg-white dark:bg-slate-900/60 shadow-sm overflow-hidden">
            
            {/* Category tabs */}
            <div className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-850 flex overflow-x-auto">
              {categoryTypes.map((type, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveCategoryIndex(idx)
                    setActiveIssueIndex(null)
                  }}
                  className={`px-5 py-3.5 text-xs font-bold font-mono uppercase tracking-wide border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                    activeCategoryIndex === idx
                      ? 'border-blue-600 text-blue-600 bg-white dark:bg-slate-900'
                      : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <CardContent className="p-6 space-y-6">
              
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-450 uppercase block font-mono">
                  Fault Assessment
                </span>
                <Heading level={3} className="text-lg font-bold text-slate-900 dark:text-white">
                  Investigate Potential Causes in {activeCategory.type}
                </Heading>
              </div>

              {/* Cause List Accordion / Expandable */}
              <div className="space-y-4">
                {activeCategory.issues.map((issue, issueIdx) => {
                  const isExpanded = activeIssueIndex === issueIdx
                  const checksCompleted = isIssueChecksCompleted(activeCategoryIndex, issueIdx, issue)

                  return (
                    <div 
                      key={issueIdx}
                      className={`border rounded-xl transition-all ${
                        isExpanded
                          ? 'border-slate-300 dark:border-slate-700 bg-slate-50/20 dark:bg-slate-900/40'
                          : 'border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/10 hover:border-slate-300 dark:hover:border-slate-750'
                      }`}
                    >
                      {/* Cause Header Toggle Button */}
                      <button
                        onClick={() => setActiveIssueIndex(isExpanded ? null : issueIdx)}
                        className="w-full px-5 py-4 flex items-center justify-between text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <span className={`h-2.5 w-2.5 rounded-full ${
                            checksCompleted ? 'bg-emerald-500' : 'bg-yellow-500 animate-pulse'
                          }`} />
                          <span className="text-sm font-bold text-slate-900 dark:text-slate-100 font-mono">
                            {issue.possibleCause}
                          </span>
                        </div>
                        <span className="text-[10.5px] font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 px-2 py-0.5 rounded uppercase">
                          {isExpanded ? 'Collapse' : 'Audit Checks'}
                        </span>
                      </button>

                      {/* Cause Checklist and Resolution Area */}
                      {isExpanded && (
                        <div className="px-5 pb-5 border-t border-slate-100 dark:border-slate-800 pt-4 space-y-5">
                          
                          {/* Diagnostic Checks checklist */}
                          <div className="space-y-2.5">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
                              Required Diagnostics Checks Checklist
                            </span>
                            <div className="space-y-2">
                              {issue.diagnosticChecks.map((check, checkIdx) => {
                                const isChecked = completedChecks[`${activeCategoryIndex}_${issueIdx}_${checkIdx}`]
                                return (
                                  <button
                                    key={checkIdx}
                                    onClick={() => toggleCheck(activeCategoryIndex, issueIdx, checkIdx)}
                                    className={`w-full flex items-start gap-3 p-3 rounded-lg border text-left transition-all cursor-pointer ${
                                      isChecked
                                        ? 'bg-slate-100 dark:bg-slate-800/20 border-slate-250 dark:border-slate-850 text-slate-450 dark:text-slate-500'
                                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 text-slate-900 dark:text-slate-200'
                                    }`}
                                  >
                                    <div className={`mt-0.5 shrink-0 h-4.5 w-4.5 rounded border flex items-center justify-center transition-colors ${
                                      isChecked
                                        ? 'bg-blue-600 border-blue-600 text-white'
                                        : 'border-slate-300 bg-transparent'
                                    }`}>
                                      {isChecked && <CheckSquare className="h-3 w-3" />}
                                    </div>
                                    <span className={`text-xs leading-normal font-sans ${isChecked ? 'line-through' : 'font-medium'}`}>
                                      {check}
                                    </span>
                                  </button>
                                )
                              })}
                            </div>
                          </div>

                          {/* Corrective Resolution Steps */}
                          <div className="border-l-4 border-yellow-500 bg-yellow-50/40 dark:bg-yellow-950/10 p-4 rounded-r-lg space-y-3">
                            <div className="flex items-center gap-2 text-yellow-750 dark:text-yellow-450">
                              <AlertTriangle className="h-4.5 w-4.5" />
                              <span className="text-xs font-bold uppercase tracking-wide font-mono">
                                HMI Corrective Action Resolution
                              </span>
                            </div>
                            <div className="space-y-1.5 pl-1.5">
                              {issue.resolution.map((step, stepIdx) => (
                                <div key={stepIdx} className="flex gap-2 items-start text-xs font-sans text-slate-700 dark:text-slate-350">
                                  <span className="font-bold text-yellow-600">{stepIdx + 1}.</span>
                                  <span>{step}</span>
                                </div>
                              ))}
                            </div>
                            <div className="pt-2">
                              <Button
                                variant="primary"
                                size="sm"
                                iconLeft={CheckCircle2}
                                onClick={() => resolveSession(true)}
                                className="text-xs font-bold bg-yellow-600 hover:bg-yellow-750 border-yellow-650 hover:border-yellow-800 text-slate-950 hover:text-black"
                              >
                                Mark Problem as Resolved
                              </Button>
                            </div>
                          </div>

                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

            </CardContent>

            {/* Bottom Actions footer */}
            <div className="border-t border-slate-100 dark:border-slate-800 px-6 py-4 bg-slate-50/50 dark:bg-slate-900/30 flex justify-between items-center gap-4 flex-wrap">
              <Button
                variant="outline"
                iconLeft={ArrowLeft}
                onClick={restartSession}
                className="text-xs font-mono font-bold"
              >
                Change Observation
              </Button>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  iconLeft={Printer}
                  onClick={handlePrint}
                  className="text-xs"
                >
                  Export Log
                </Button>
                <Button
                  variant="primary"
                  iconLeft={CheckCircle2}
                  onClick={() => resolveSession(true)}
                  className="text-xs font-bold bg-emerald-600 hover:bg-emerald-700 border-emerald-600 hover:border-emerald-700 text-white"
                >
                  Mark Problem as Resolved
                </Button>
              </div>
            </div>

          </Card>
        </div>

      </div>
    </>
  )
}
