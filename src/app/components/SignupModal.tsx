'use client'

import { EyeFilledIcon, EyeSlashFilledIcon, GoogleIcon, GithubIcon, LinkedinIcon, LockIcon, MailIcon, FacebookIcon, TrustwalletIcon } from './Icon'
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

interface SignupModalProps {
  isOpen: boolean
  onOpenChange: () => void
  onCloseAll?: () => void
  onShowSignin?: () => void
}

export default function SignupModal({ isOpen, onOpenChange, onCloseAll, onShowSignin }: SignupModalProps) {
  const { signup, googleSignup } = useAuth()
  const [isVisible, setIsVisible] = React.useState(false)
  const [isConfirmVisible, setIsConfirmVisible] = React.useState(false)
  const [email, setEmail] = React.useState('')
  const [emailError, setEmailError] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [confirmPassword, setConfirmPassword] = React.useState('')
  const [passwordError, setPasswordError] = React.useState('')
  const [confirmPasswordError, setConfirmPasswordError] = React.useState('')
  const [signupError, setSignupError] = React.useState('')
  const [isLoading, setIsLoading] = React.useState(false)

  // Reset form when modal is closed
  React.useEffect(() => {
    if (!isOpen) {
      setEmail('')
      setPassword('')
      setConfirmPassword('')
      setEmailError('')
      setPasswordError('')
      setConfirmPasswordError('')
      setSignupError('')
      setIsVisible(false)
      setIsConfirmVisible(false)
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

  const validatePassword = (password: string) => {
    if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters long')
      return false
    }
    if (password.length > 128) {
      setPasswordError('Password must be less than 128 characters')
      return false
    }
    setPasswordError('')
    return true
  }

  const getPasswordStrength = (password: string) => {
    if (password.length === 0) return { strength: 'none', color: 'text-gray-400', text: '' }
    if (password.length < 6) return { strength: 'weak', color: 'text-red-500', text: 'Weak' }
    if (password.length < 8) return { strength: 'fair', color: 'text-orange-500', text: 'Fair' }
    if (password.length < 10) return { strength: 'good', color: 'text-yellow-500', text: 'Good' }
    return { strength: 'strong', color: 'text-green-500', text: 'Strong' }
  }

  const validateConfirmPassword = (confirmPassword: string) => {
    if (!confirmPassword) {
      setConfirmPasswordError('Please confirm your password')
      return false
    }
    if (confirmPassword !== password) {
      setConfirmPasswordError('Passwords do not match')
      return false
    }
    setConfirmPasswordError('')
    return true
  }

  const handleEmailChange = (value: string) => {
    setEmail(value)
    if (emailError) {
      validateEmail(value)
    }
    // Clear signup error when user starts typing
    if (signupError) {
      setSignupError('')
    }
  }

  const handlePasswordChange = (value: string) => {
    setPassword(value)
    if (passwordError) {
      validatePassword(value)
    }
    // Re-validate confirm password when password changes
    if (confirmPassword && confirmPasswordError) {
      validateConfirmPassword(confirmPassword)
    }
    // Clear signup error when user starts typing
    if (signupError) {
      setSignupError('')
    }
  }

  const handleConfirmPasswordChange = (value: string) => {
    setConfirmPassword(value)
    if (confirmPasswordError) {
      validateConfirmPassword(value)
    }
    // Clear signup error when user starts typing
    if (signupError) {
      setSignupError('')
    }
  }

  const handleSubmit = async () => {
    // Clear previous errors
    setSignupError('')
    
    // Validate all fields
    const isEmailValid = validateEmail(email)
    const isPasswordValid = validatePassword(password)
    const isConfirmPasswordValid = validateConfirmPassword(confirmPassword)
    
    if (!isEmailValid || !isPasswordValid || !isConfirmPasswordValid) {
      return
    }

    setIsLoading(true)
    try {
      await signup(email, password)
      onOpenChange()
    } catch (error) {
      console.error('Signup failed:', error)
      let errorMessage = 'Signup failed. Please try again.'
      
      if (error instanceof Error) {
        const errorText = error.message.toLowerCase()
        if (errorText.includes('email-already-in-use') || errorText.includes('already exists')) {
          errorMessage = 'An account with this email already exists. Please sign in instead.'
        } else if (errorText.includes('weak-password')) {
          errorMessage = 'Password is too weak. Please choose a stronger password.'
        } else if (errorText.includes('network') || errorText.includes('fetch')) {
          errorMessage = 'Network error. Please check your connection and try again.'
        } else {
          errorMessage = error.message
        }
      }
      
      setSignupError(errorMessage)
      // Clear passwords for security when there's an error
      setPassword('')
      setConfirmPassword('')
    } finally {
      setIsLoading(false)
    }
  }

  const toggleVisibility = () => setIsVisible(!isVisible)
  const toggleConfirmVisibility = () => setIsConfirmVisible(!isConfirmVisible)

  const handleGoogleSignUp = async () => {
    setIsLoading(true)
    setSignupError('')
    try {
      await googleSignup()
      onOpenChange()
    } catch (error) {
      console.error('Google signup failed:', error)
      let errorMessage = 'Google signup failed. Please try again.'
      
      if (error instanceof Error) {
        const errorText = error.message.toLowerCase()
        if (errorText.includes('popup-closed')) {
          errorMessage = 'Signup was cancelled. Please try again.'
        } else if (errorText.includes('network') || errorText.includes('fetch')) {
          errorMessage = 'Network error. Please check your connection and try again.'
        } else if (errorText.includes('cancelled')) {
          errorMessage = 'Signup was cancelled. Please try again.'
        } else {
          errorMessage = error.message
        }
      }
      
      setSignupError(errorMessage)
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
              <h1 className='text-mxl font-bold leading-12 text-[var(--color-text-lg)]'>Create Account</h1>
              <p className='text-mgl font-normal text-[var(--color-text-grey-lg)] leading-[30px]'>Join us today</p>

              <div>
                <p className='text-[16px] font-bold text-[var(--color-text-email)] leading-[26px]'>Email</p>
                <div>
                  <Input
                    className={`w-full bg-[#F3F4F6] rounded-lg ${emailError ? 'border-red-500' : ''}`}
                    type='email'
                    placeholder='Enter email (@prolocalize.com)'
                    startContent={<MailIcon width={24} height={24} />}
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
                <p className='text-[16px] font-bold text-[var(--color-text-email)] leading-[26px]'>New Password</p>
                <div>
                  <Input
                    className={`w-full bg-[#F3F4F6] rounded-lg ${passwordError ? 'border-red-500' : ''}`}
                    startContent={<LockIcon width={24} height={24} />}
                    endContent={
                      <button
                        aria-label="toggle password visibility"
                        className="focus:outline-solid outline-transparent"
                        type="button"
                        onClick={toggleVisibility}
                      >
                        {isVisible ? (
                          <span className="text-2xl text-default-400 pointer-events-none">
                            <EyeSlashFilledIcon width={24} height={24} />
                          </span>
                        ) : (
                          <span className="text-2xl text-default-400 pointer-events-none">
                            <EyeFilledIcon width={24} height={24} /> 
                          </span>
                        )}
                      </button>
                    }
                    placeholder="Enter password"
                    type={isVisible ? "text" : "password"}
                    variant="bordered"
                    value={password}
                    onValueChange={handlePasswordChange}
                    required
                    minLength={6}
                  />
                </div>
                {passwordError && (
                  <p className='text-red-500 text-sm mt-1'>{passwordError}</p>
                )}
                {password && !passwordError && (
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">Strength:</span>
                    <span className={`text-xs font-medium ${getPasswordStrength(password).color}`}>
                      {getPasswordStrength(password).text}
                    </span>
                  </div>
                )}
              </div>

              <div>
                <p className='text-[16px] font-bold text-[var(--color-text-email)] leading-[26px]'>Confirm Password</p>
                <div>
                  <Input
                    className={`w-full bg-[#F3F4F6] rounded-lg ${
                      confirmPasswordError ? 'border-red-500' : 
                      confirmPassword && password && confirmPassword === password ? 'border-green-500' : ''
                    }`}
                    startContent={<LockIcon width={24} height={24} />}
                    endContent={
                      <div className="flex items-center gap-2">
                        {confirmPassword && password && confirmPassword === password && !confirmPasswordError && (
                          <svg className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9 12l-4-4 1.414-1.414L9 9.172l5.586-5.586L16 5.586 9 12z" clipRule="evenodd" />
                          </svg>
                        )}
                        <button
                          aria-label="toggle confirm password visibility"
                          className="focus:outline-solid outline-transparent"
                          type="button"
                          onClick={toggleConfirmVisibility}
                        >
                          {isConfirmVisible ? (
                            <span className="text-2xl text-default-400 pointer-events-none">
                              <EyeSlashFilledIcon width={24} height={24} />
                            </span>
                          ) : (
                            <span className="text-2xl text-default-400 pointer-events-none">
                              <EyeFilledIcon width={24} height={24} />
                            </span>
                          )}
                        </button>
                      </div>
                    }
                    placeholder="Confirm your password"
                    type={isConfirmVisible ? "text" : "password"}
                    variant="bordered"
                    value={confirmPassword}
                    onValueChange={handleConfirmPasswordChange}
                    required
                    minLength={6}
                  />
                </div>
                {confirmPasswordError && (
                  <p className='text-red-500 text-sm mt-1'>{confirmPasswordError}</p>
                )}
                {confirmPassword && password && confirmPassword === password && !confirmPasswordError && (
                  <p className='text-green-600 text-sm mt-1'>✓ Passwords match</p>
                )}
              </div>

              {/* Signup Error Display */}
              {signupError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-3">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-red-600 text-sm font-medium">{signupError}</p>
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
                  isDisabled={!email || !!emailError || !password || !!passwordError || !confirmPassword || !!confirmPasswordError || isLoading}
                  onPress={handleSubmit}
                >
                  {isLoading ? 'Signing up...' : 'Sign up'}
                </Button>
              </div>

              <div className='text-[12px] font-bold leading-5 text-[#6E7787] text-center uppercase mt-4'>or continue with</div>

              <div className='flex justify-between py-4'>
                <Button
                  isIconOnly
                  variant="light"
                  onPress={handleGoogleSignUp}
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
                 Already have an account?{' '}
                 <button
                   onClick={() => {
                     if (onShowSignin) {
                       onShowSignin()
                     } else if (onCloseAll) {
                       onCloseAll()
                     } else {
                       onOpenChange()
                     }
                   }}
                   className='text-[var(--color-active-text)] text-[14px] leading-[22px] font-bold cursor-pointer'
                 >
                   Sign in
                 </button>
               </div>
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  )
} 