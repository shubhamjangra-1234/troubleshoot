import React from 'react'
import TroubleshootLayout from '@/layouts/troubleshoot-layout/TroubleshootLayout'
import MachineSelectPage from './MachineSelect'
import ProblemSelectPage from './ProblemSelect'
import TroubleshootEnginePage from './Engine'
import { TroubleshootProvider, useTroubleshootContext } from '@/context/TroubleshootContext'

/**
 * Entry point for the Troubleshoot Module.
 * Wraps the state-driven wizard in TroubleshootProvider.
 */
export default function TroubleshootPage() {
  return (
    <TroubleshootProvider>
      <TroubleshootWizard />
    </TroubleshootProvider>
  )
}

function TroubleshootWizard() {
  const { selectedMachine, selectedProblem } = useTroubleshootContext()

  const renderActiveStep = () => {
    if (!selectedMachine) {
      return <MachineSelectPage />
    }
    if (!selectedProblem) {
      return <ProblemSelectPage />
    }
    return <TroubleshootEnginePage />
  }

  return (
    <TroubleshootLayout>
      {renderActiveStep()}
    </TroubleshootLayout>
  )
}
