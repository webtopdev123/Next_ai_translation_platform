'use client'

import { EyeFilledIcon, EyeSlashFilledIcon, GoogleIcon, GithubIcon, LinkedinIcon, LockIcon, MailIcon, TrustwalletIcon, FacebookIcon } from './Icon'

import {
  Modal,
  ModalContent,
  ModalBody,
  Button,
  Input,
} from '@heroui/react'
import Link from 'next/link'
import React from "react"
import { useAuth } from '@/contexts/AuthContext'

interface SigninModalProps {
  isOpen: boolean
  onOpenChange: () => void
  onShowSignup: () => void
}

export default function SigninModal({ isOpen, onOpenChange, onShowSignup }: SigninModalProps) {
  const { login, googleLogin } = useAuth()
  const [isVisible, setIsVisible] = React.useState(false)
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [emailError, setEmailError] = React.useState('')
  const [loginError, setLoginError] = React.useState('')
  const [isLoading, setIsLoading] = React.useState(false)

  // Reset form when modal is closed
  React.useEffect(() => {
    if (!isOpen) {
      setEmail('')
      setPassword('')
      setEmailError('')
      setLoginError('')
      setIsVisible(false)
      setIsLoading(false)
    }
  }, [isOpen])
  

  const validateEmail = (email: string) => {
    const emailRegex = /^[A-Za-z0-9._%+-]+@prolocalize\.com$/
    if (!emailRegex.test(email)) {
      setEmailError('Only emails with domain @prolocalize.com are allowed')
      return false
    }
    setEmailError('')
    return true
  }

  const handleEmailChange = (value: string) => {
    setEmail(value)
    if (emailError) {
      validateEmail(value)
    }
    // Clear login error when user starts typing
    if (loginError) {
      setLoginError('')
    }
  }

  const handlePasswordChange = (value: string) => {
    setPassword(value)
    // Clear login error when user starts typing
    if (loginError) {
      setLoginError('')
    }
  }
  
  const toggleVisibility = () => setIsVisible(!isVisible)
  const handleSubmit = async () => {
    if (!password.trim()) {
      setLoginError('Please enter your password.')
      return
    }
    
    if (validateEmail(email)) {
      setIsLoading(true)
      setLoginError('')
      try {
        await login(email, password)
        // Show brief success message before closing
        setLoginError('')
        // Close modal after successful login
        onOpenChange()
      }
      catch (error) {
        console.error('Sign-in failed:', error)
        let errorMessage = 'Sign-in failed. Please try again.'
        
        if (error instanceof Error) {
          const errorText = error.message.toLowerCase()
          if (errorText.includes('user-not-found') || errorText.includes('wrong-password')) {
            errorMessage = 'Invalid email or password. Please check your credentials and try again.'
          } else if (errorText.includes('too-many-requests')) {
            errorMessage = 'Too many failed attempts. Please wait a moment before trying again.'
          } else if (errorText.includes('network') || errorText.includes('fetch')) {
            errorMessage = 'Network error. Please check your connection and try again.'
          } else {
            errorMessage = error.message
          }
        }
        
        setLoginError(errorMessage)
        // Clear password for security when there's an error
        setPassword('')
      } finally {
        setIsLoading(false)
      }
    }
  }


  const handleGoogleSignIn = async () => {
    setIsLoading(true)
    setLoginError('')
    try {
      await googleLogin()
      onOpenChange()
    } catch (error) {
      console.error('Google sign-in failed:', error)
      let errorMessage = 'Google sign-in failed. Please try again.'
      
      if (error instanceof Error) {
        const errorText = error.message.toLowerCase()
        if (errorText.includes('popup-closed')) {
          errorMessage = 'Sign-in was cancelled. Please try again.'
        } else if (errorText.includes('network') || errorText.includes('fetch')) {
          errorMessage = 'Network error. Please check your connection and try again.'
        } else if (errorText.includes('cancelled')) {
          errorMessage = 'Sign-in was cancelled. Please try again.'
        } else {
          errorMessage = error.message
        }
      }
      
      setLoginError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      hideCloseButton
    >
      <ModalContent>
        {() => (
          <>
            <ModalBody>
              <h1 className='text-mxl font-bold leading-12 text-[var(--color-text-lg)]'>Hello.</h1>
              <p className='text-mgl font-normal text-[var(--color-text-grey-lg)] leading-[30px]'>Welcome back</p>

                <div>
                  <p className='text-[16px] font-bold text-[var(--color-text-email)] leading-[26px]'>Email</p>
                  <div>
                    <Input
                      className={`w-full bg-[#F3F4F6] rounded-lg ${emailError ? 'border-red-500' : ''}`}
                      type='email'
                      placeholder='Enter email (@prolocalize.com)'
                      startContent={<MailIcon width={20} height={20} />}
                      value={email}
                      onValueChange={handleEmailChange}
                      onBlur={() => validateEmail(email)}
                    />
                  </div>
                  {emailError && (
                    <p className='text-red-500 text-sm mt-1'>{emailError}</p>
                  )}
                </div>

              <div>
                <p className='text-[16px] font-bold text-[var(--color-text-email)] leading-[26px]'>Password</p>
                <div>
                  <Input
                    className="w-full bg-[#F3F4F6] rounded-lg"
                    startContent={<LockIcon width={20} height={20} />}
                    endContent={
                      <button
                        aria-label="toggle password visibility"
                        className="focus:outline-solid outline-transparent"
                        type="button"
                        onClick={toggleVisibility}
                      >
                        {isVisible ? (
                          <span className="text-2xl text-default-400 pointer-events-none">
                            <EyeSlashFilledIcon width={20} height={20} />
                          </span>
                        ) : (
                          <span className="text-2xl text-default-400 pointer-events-none">
                            <EyeFilledIcon width={20} height={20} />
                          </span>
                        )}
                      </button>
                    }
                    placeholder="Enter your password"
                    type={isVisible ? "text" : "password"}
                    variant="bordered"
                    value={password}
                    onValueChange={handlePasswordChange}
                    required
                    minLength={6}
                  />
                </div>
              </div>

              <Link href='/'>
                <p className='font-normal text-sm text-[#636AE8] text-right cursor-pointer'>Forgot password?</p>
              </Link>

              {/* Login Error Display */}
              {loginError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-3">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-red-600 text-sm font-medium">{loginError}</p>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <Button
                  fullWidth
                  color='primary'
                  radius='sm'
                  className='text-[16px] leading-[26px] font-normal mt-3'
                  isDisabled={!email || !!emailError || isLoading}
                  isLoading={isLoading}
                  onPress={handleSubmit}
                >
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </Button>
              </div>

              <div className='text-[12px] font-bold leading-5 text-[#6E7787] text-center uppercase mt-4'>or continue with</div>

              <div className='flex justify-between py-4'>
                <Button
                  isIconOnly
                  variant="light"
                  onPress={handleGoogleSignIn}
                  className="w-12 h-12 p-0"
                  isDisabled={isLoading}
                >
                  <GoogleIcon width={48} height={48} />
                </Button>
                <Link href='/'>
                  <GithubIcon width={48} height={48} />
                </Link>
                <Link href='/'>
                  <TrustwalletIcon width={48} height={48} />
                </Link>
                <Link href='/'>
                  <LinkedinIcon width={48} height={48} />
                </Link>
                <Link href='/'>
                  <FacebookIcon width={48} height={48} />
                </Link>
              </div>

               <div className='font-normal text-[14px] leading-[22px] text-[var(--color-text-lg)] text-center py-4'>
                 Don&apos;t have an account?{' '}
                 <button
                   onClick={() => {
                     onShowSignup()
                   }}
                   className='text-[var(--color-active-text)] text-[14px] leading-[22px] font-bold cursor-pointer'
                 >
                   Sign up
                 </button>
               </div>
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  )
} 