import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const EnquiryContext = createContext(null)

export function EnquiryProvider({ children }) {
  const [enquiryState, setEnquiryState] = useState({
    isOpen: false,
    defaultSubject: 'General Project Enquiry',
  })

  const openEnquiry = useCallback((subject) => {
    setEnquiryState({
      isOpen: true,
      defaultSubject: subject || 'General Project Enquiry',
    })
  }, [])

  const closeEnquiry = useCallback(() => {
    setEnquiryState((prev) => ({ ...prev, isOpen: false }))
  }, [])

  const value = useMemo(
    () => ({
      isOpen: enquiryState.isOpen,
      defaultSubject: enquiryState.defaultSubject,
      openEnquiry,
      closeEnquiry,
    }),
    [enquiryState.isOpen, enquiryState.defaultSubject, openEnquiry, closeEnquiry]
  )

  return (
    <EnquiryContext.Provider value={value}>
      {children}
    </EnquiryContext.Provider>
  )
}

export function useEnquiry() {
  const context = useContext(EnquiryContext)
  if (!context) {
    throw new Error('useEnquiry must be used within an EnquiryProvider')
  }
  return context
}
