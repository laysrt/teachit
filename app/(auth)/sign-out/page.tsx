'use client'

import { useClerk } from '@clerk/nextjs'
import { useEffect } from 'react'

export default function SignOutPage() {
  const { signOut } = useClerk()
  
  useEffect(() => {
    signOut(() => window.location.href = '/sign-up')
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p>Déconnexion...</p>
    </div>
  )
}