'use client'

import { Button, useDisclosure } from '@heroui/react'
import React from "react"
import { useAuth } from '@/contexts/AuthContext'
import SigninModal from './SigninModal'
import SignupModal from './SignupModal'




export default function Header() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure()
  const [showSignup, setShowSignup] = React.useState(false)
  const { user, loading } = useAuth()

  const handleShowSignup = () => {
    setShowSignup(true)
    // The signin modal will automatically close because isOpen={isOpen && !showSignup}
  }

  const handleShowSignin = () => {
    setShowSignup(false)
  }

  const handleCloseAllModals = () => {
    setShowSignup(false)
    onOpenChange()
  }


  if (loading) {
    return (
      <div className='fixed right-0 top-0 w-[100px] h-[80px] bg-white z-10'>
        <div className='flex w-full h-full items-center justify-end px-4 md:px-10'>
          <div>Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <>
      {!user && (
        <div className='fixed right-0 top-0 w-[100px] h-[80px] bg-white z-10'>
          <div className='flex w-full h-full items-center justify-end px-4 md:px-10'>
            <Button
              onPress={onOpen}
              color='primary'
              className=''
              radius='full'
            >
              Sign In
            </Button>
          </div>
        </div>
      )}

      <SigninModal 
        isOpen={isOpen && !showSignup} 
        onOpenChange={onOpenChange} 
        onShowSignup={handleShowSignup}
      />
      <SignupModal 
        isOpen={isOpen && showSignup} 
        onOpenChange={handleShowSignin} 
        onCloseAll={handleCloseAllModals}
        onShowSignin={handleShowSignin}
      />
    </>
  )
}
