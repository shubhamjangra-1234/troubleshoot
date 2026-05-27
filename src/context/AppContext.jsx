import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext(undefined)

/**
 * AppState Context provider to share generic session data across modules.
 */
export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  
  return (
    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppState = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppState must be used within an AppProvider')
  }
  return context
}
