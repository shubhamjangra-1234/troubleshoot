import React, { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/routes/route-paths'
import troubleshootingDataJson from '@/data/troubleshooting-data.json'

const TroubleshootContext = createContext(undefined)

// Dynamic details for machine models
const MACHINE_MODEL_DETAILS = {
  Forza: {
    name: 'Forza Series',
    type: 'Hydraulic / Toggle Clamping',
    description: 'High-speed, heavy-duty workhorse series. Equipped with rapid toggle linkages, double-cylinder injection systems, and proportional hydraulics.',
    specs: 'Clamping Force: 100T - 450T | Tie-Bar Distance: 410x410 - 780x780 mm | Screw Diameter: 35 - 75 mm'
  },
  Xenon: {
    name: 'Xenon Series',
    type: 'All-Electric Precision Clamping',
    description: 'Ultra-precise all-electric series designed for cleanrooms, high-tech, medical device manufacturing, and micro-moulding applications.',
    specs: 'Clamping Force: 50T - 300T | Injection Speed: Up to 500 mm/s | Position Accuracy: ±0.01 mm'
  }
}

// Baseline PLC Telemetry settings
const BASELINE_TELEMETRY = {
  system_pressure: 135.0, // bar
  flow_rate: 45.2, // L/min
  clamping_force: 350.0, // kN
  lube_pressure: 24.1, // bar
  barrel_temp_1: 220.0, // °C
  barrel_temp_2: 225.0, // °C
  barrel_temp_3: 230.0, // °C
  barrel_temp_4: 232.0, // °C (nozzle)
  mould_temp: 24.5, // °C
  plc_voltage: 24.0, // VDC
  scale_voltage: 10.0, // V
  earthing_resistance: 0.08, // Ohm
  decompression_pressure: 8.5, // bar
  oil_foaming: 0, // 0 = OK, 1 = Alarm
  adjust_pulses: 12,
  sensor_signal: 1 // 1 = OK, 0 = Alarm
}

export const TroubleshootProvider = ({ children }) => {
  const navigate = useNavigate()
  
  // Extract project details
  const { project, version, lastUpdated, machineModels, troubleshootingData } = troubleshootingDataJson

  // Application wizard states
  const [selectedMachine, setSelectedMachine] = useState(null) // 'Forza' | 'Xenon' | null
  const [selectedProblem, setSelectedProblem] = useState(null) // Observation object | null
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0) // Index in selectedProblem.categories
  const [activeIssueIndex, setActiveIssueIndex] = useState(null) // Index of expanded issue inside selected category
  const [completedChecks, setCompletedChecks] = useState({}) // Key: "{catIndex}_{issueIndex}_{checkIndex}" -> bool
  const [sessionResolved, setSessionResolved] = useState(false)

  // Live PLC telemetry state
  const [telemetry, setTelemetry] = useState(BASELINE_TELEMETRY)

  // Trigger telemetry anomalies based on active problem/observation
  useEffect(() => {
    if (!selectedProblem) {
      setTelemetry(BASELINE_TELEMETRY)
      return
    }

    setTelemetry((prev) => {
      const base = { ...BASELINE_TELEMETRY }
      
      switch (selectedProblem.id) {
        case 1: // Mould Not Opening
          base.clamping_force = 425.0
          base.system_pressure = 48.0 // Stuck valve / low pressure
          base.lube_pressure = 5.2 // Poor grease lubrication
          break
        case 2: // Locking Drops Immediately
          base.system_pressure = 135.0
          base.lube_pressure = 22.4
          base.clamping_force = 85.0 // Immediate drop representation
          break
        case 3: // Ejector Not Working
          base.system_pressure = 95.0
          base.scale_voltage = 2.4 // Disturbed linear scale signal
          break
        case 4: // Mould Height Alarm
          base.scale_voltage = 0.5 // Earthing / wiring issue
          base.earthing_resistance = 12.85 // High impedance alarm
          break
        case 5: // Auto Adjust Not Working
          base.adjust_pulses = 0 // Sensor wiring fault
          base.sensor_signal = 0
          break
        case 6: // Abnormal Sound During Mould Movement
          base.lube_pressure = 2.1 // Dry slide lines
          base.clamping_force = 380.0
          break
        case 7: // Heat Increasing Above Set
          base.barrel_temp_3 = 245.5
          base.barrel_temp_4 = 278.4 // Thermal runaway zone 4
          break
        case 8: // Charging Not Happening
          base.system_pressure = 18.0 // Low hydraulic charging signal
          base.flow_rate = 1.5
          break
        case 9: // High Locking Time
          base.clamping_force = 120.0 // Slow buildup
          base.system_pressure = 105.0
          break
        case 10: // Current Leakage
          base.earthing_resistance = 8.42 // Critical earth leakage resistance
          base.plc_voltage = 21.8 // Voltage drop leakage representation
          break
        case 11: // Linear Positions Not Visible
          base.scale_voltage = 0.0 // Scaler disconnected
          base.earthing_resistance = 18.5
          break
        case 12: // Clamp Opening Jerks
          base.decompression_pressure = 1.1 // Low decompression
          base.oil_foaming = 1 // Oil foaming warning
          break
        case 13: // Insufficient Pressure
          base.system_pressure = 32.5 // Pressure failure
          base.flow_rate = 14.2
          break
        default:
          break
      }
      return base
    })
  }, [selectedProblem])

  // PLC live noise loop
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry((prev) => {
        const noise = (Math.random() - 0.5)
        
        // Ensure some random fluctuations
        return {
          ...prev,
          system_pressure: parseFloat(Math.max(0, prev.system_pressure + noise * 1.5).toFixed(1)),
          flow_rate: parseFloat(Math.max(0, prev.flow_rate + noise * 0.8).toFixed(1)),
          clamping_force: parseFloat(Math.max(0, prev.clamping_force + noise * 4.0).toFixed(1)),
          lube_pressure: parseFloat(Math.max(0, prev.lube_pressure + noise * 0.5).toFixed(1)),
          barrel_temp_1: parseFloat((prev.barrel_temp_1 + noise * 0.3).toFixed(1)),
          barrel_temp_2: parseFloat((prev.barrel_temp_2 + noise * 0.3).toFixed(1)),
          barrel_temp_3: parseFloat((prev.barrel_temp_3 + noise * 0.3).toFixed(1)),
          barrel_temp_4: parseFloat((prev.barrel_temp_4 + noise * 0.3).toFixed(1)),
          mould_temp: parseFloat((prev.mould_temp + noise * 0.1).toFixed(1)),
          plc_voltage: parseFloat(Math.max(22.0, Math.min(26.0, prev.plc_voltage + noise * 0.02)).toFixed(2)),
          scale_voltage: parseFloat(Math.max(0, Math.min(12.0, prev.scale_voltage + noise * 0.01)).toFixed(2)),
          earthing_resistance: parseFloat(Math.max(0.01, prev.earthing_resistance + noise * 0.002).toFixed(3)),
          decompression_pressure: parseFloat(Math.max(0, prev.decompression_pressure + noise * 0.1).toFixed(1)),
          adjust_pulses: prev.adjust_pulses + (selectedProblem?.id === 5 ? 0 : (Math.random() > 0.9 ? 1 : 0))
        }
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [selectedProblem])

  // Context methods
  const selectMachine = (machineId) => {
    setSelectedMachine(machineId)
    setSelectedProblem(null)
    setActiveCategoryIndex(0)
    setActiveIssueIndex(null)
    setCompletedChecks({})
    setSessionResolved(false)
  }

  const selectProblem = (problemId) => {
    const match = troubleshootingData.find((item) => item.id === parseInt(problemId))
    setSelectedProblem(match || null)
    setActiveCategoryIndex(0)
    setActiveIssueIndex(null)
    setCompletedChecks({})
    setSessionResolved(false)
  }

  const toggleCheck = (categoryIndex, issueIndex, checkIndex) => {
    const key = `${categoryIndex}_${issueIndex}_${checkIndex}`
    setCompletedChecks((prev) => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const resolveSession = (status) => {
    setSessionResolved(status)
  }

  const restartSession = () => {
    setSelectedProblem(null)
    setActiveCategoryIndex(0)
    setActiveIssueIndex(null)
    setCompletedChecks({})
    setSessionResolved(false)
  }

  const resetSession = () => {
    setSelectedMachine(null)
    setSelectedProblem(null)
    setActiveCategoryIndex(0)
    setActiveIssueIndex(null)
    setCompletedChecks({})
    setSessionResolved(false)
    navigate(ROUTES.LANDING)
  }

  return (
    <TroubleshootContext.Provider
      value={{
        project,
        version,
        lastUpdated,
        machineModels,
        troubleshootingData,
        selectedMachine,
        selectedProblem,
        activeCategoryIndex,
        activeIssueIndex,
        completedChecks,
        sessionResolved,
        telemetry,
        MACHINE_MODEL_DETAILS,
        selectMachine,
        selectProblem,
        setActiveCategoryIndex,
        setActiveIssueIndex,
        toggleCheck,
        resolveSession,
        restartSession,
        resetSession
      }}
    >
      {children}
    </TroubleshootContext.Provider>
  )
}

export const useTroubleshootContext = () => {
  const context = useContext(TroubleshootContext)
  if (context === undefined) {
    throw new Error('useTroubleshootContext must be used within a TroubleshootProvider')
  }
  return context
}
