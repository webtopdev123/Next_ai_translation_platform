'use client'

import { useState } from 'react'
import { Modal, ModalContent, ModalHeader, ModalBody, Button, Input } from '@heroui/react'

interface CustomUser {
  uid: string;
  email: string;
  display_name?: string;
  photo_url?: string;
  email_verified: boolean;
  provider?: string;
}

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
  user: CustomUser | null
}

export default function SettingsModal({ isOpen, onClose, user }: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState('accounts')
  const [name, setName] = useState(user?.display_name || '')
  const [surname, setSurname] = useState('')

  const handleResetPassword = () => {
    // TODO: Implement password reset functionality
    console.log('Reset password clicked')
  }

  const handleDeleteAccount = () => {
    // TODO: Implement account deletion functionality
    console.log('Delete account clicked')
  }

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      size="3xl"
      scrollBehavior="inside"
      classNames={{
        base: "max-h-[90vh]",
        body: "p-0",
        header: "p-0",
        footer: "p-0"
      }}
    >
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1 p-6 border-b border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-800">Settings</h2>
        </ModalHeader>
        
        <ModalBody className="p-0">
          <div className="flex min-h-80">
            {/* Left Sidebar Navigation */}
            <div className="w-48 bg-[#CFE2FF] p-6">
              <nav className="space-y-4">
                <p
                  className={`w-full justify-start cursor-pointer text-2xl font-normal ${activeTab === 'accounts' ? 'text-active-text font-bold' : 'text-black'}`}
                  onClick={() => setActiveTab('accounts')}
                >
                  Accounts
                </p>
                <p
                  className={`w-full justify-start cursor-pointer text-2xl font-normal ${activeTab === 'billings' ? 'text-active-text font-bold' : 'text-black'}`}
                  onClick={() => setActiveTab('billings')}
                >
                  Billings
                </p>
              </nav>
            </div>

            {/* Right Content Area */}
            <div className="flex-1 p-6">
              {activeTab === 'accounts' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-800">Account</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <p className="text-gray-900">{user?.email || 'global@prolocalize.com'}</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Name
                      </label>
                      <Input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        variant="bordered"
                        size="md"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Surname
                      </label>
                      <Input
                        type="text"
                        value={surname}
                        onChange={(e) => setSurname(e.target.value)}
                        placeholder="Enter your surname"
                        variant="bordered"
                        size="md"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4 justify-end">
                    <Button
                      variant="bordered"
                      color="primary"
                      onClick={handleResetPassword}
                    >
                      Reset Password
                    </Button>
                    <Button
                      variant="bordered"
                      color="danger"
                      onClick={handleDeleteAccount}
                    >
                      Delete Account
                    </Button>
                  </div>
                </div>
              )}

              {activeTab === 'billings' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-800">Billing</h3>
                  <p className="text-gray-600">Billing information and settings will be displayed here.</p>
                  {/* TODO: Add billing content */}
                </div>
              )}
            </div>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
} 