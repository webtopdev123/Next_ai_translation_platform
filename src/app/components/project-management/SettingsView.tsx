'use client'

import React, { useState } from 'react'
import { Progress, Button, Input } from '@heroui/react'

interface ProjectOverview {
    projectName: string
    projectNumber: string
    service: string
    languages: string
    progress: number
    dueDate: string
}

interface BillingInfo {
    amount: string
    profits: string
    purchaseOrder: string
}

interface ClientInfo {
    clientNumber: string
    clientName: string
    clientType: string
    startDate: string
    email: string
    totalOrderNumbers: string
    totalOrderAmount: string
    paymentTerm: string
    paymentMethod: string
}

const mockProjectOverview: ProjectOverview = {
    projectName: 'Test New Project',
    projectNumber: 'PLZ-PRJ-001',
    service: 'Translation',
    languages: 'English > Chinese, Thai',
    progress: 45,
    dueDate: '08 Sep 2025'
}

const mockBillingInfo: BillingInfo = {
    amount: '$256.00',
    profits: '$56.00',
    purchaseOrder: 'PLZ-PO-001'
}

const mockClientInfo: ClientInfo = {
    clientNumber: 'PLZ-CLT-001',
    clientName: 'ABC Company Ltd.',
    clientType: 'Company',
    startDate: '',
    email: '',
    totalOrderNumbers: '',
    totalOrderAmount: '',
    paymentTerm: '',
    paymentMethod: ''
}

export default function SettingsView() {
    const [isEditingOverview, setIsEditingOverview] = useState(false)
    const [isEditingBilling, setIsEditingBilling] = useState(false)
    const [isEditingClient, setIsEditingClient] = useState(false)

    // State for form data
    const [overviewData, setOverviewData] = useState(mockProjectOverview)
    const [billingData, setBillingData] = useState(mockBillingInfo)
    const [clientData, setClientData] = useState(mockClientInfo)

    // Loading states
    const [isSavingOverview, setIsSavingOverview] = useState(false)
    const [isSavingBilling, setIsSavingBilling] = useState(false)
    const [isSavingClient, setIsSavingClient] = useState(false)

    const handleEditOverview = () => {
        setIsEditingOverview(true)
    }

    const handleEditBilling = () => {
        setIsEditingBilling(true)
    }

    const handleEditClient = () => {
        setIsEditingClient(true)
    }

    const handleSaveOverview = async () => {
        // Basic validation
        if (!overviewData.projectName.trim()) {
            alert('Project name is required')
            return
        }
        if (!overviewData.projectNumber.trim()) {
            alert('Project number is required')
            return
        }
        if (overviewData.progress < 0 || overviewData.progress > 100) {
            alert('Progress must be between 0 and 100')
            return
        }

        setIsSavingOverview(true)
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))
            console.log('Saving overview data:', overviewData)
            setIsEditingOverview(false)
            // You could add a success toast here
        } catch (error) {
            console.error('Error saving overview:', error)
            alert('Failed to save overview data')
        } finally {
            setIsSavingOverview(false)
        }
    }

    const handleSaveBilling = async () => {
        // Basic validation
        if (!billingData.amount.trim()) {
            alert('Amount is required')
            return
        }
        if (!billingData.purchaseOrder.trim()) {
            alert('Purchase Order is required')
            return
        }

        setIsSavingBilling(true)
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))
            console.log('Saving billing data:', billingData)
            setIsEditingBilling(false)
            // You could add a success toast here
        } catch (error) {
            console.error('Error saving billing:', error)
            alert('Failed to save billing data')
        } finally {
            setIsSavingBilling(false)
        }
    }

    const handleSaveClient = async () => {
        // Basic validation
        if (!clientData.clientName.trim()) {
            alert('Client name is required')
            return
        }
        if (!clientData.clientNumber.trim()) {
            alert('Client number is required')
            return
        }
        if (clientData.email && !clientData.email.includes('@')) {
            alert('Please enter a valid email address')
            return
        }

        setIsSavingClient(true)
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))
            console.log('Saving client data:', clientData)
            setIsEditingClient(false)
            // You could add a success toast here
        } catch (error) {
            console.error('Error saving client:', error)
            alert('Failed to save client data')
        } finally {
            setIsSavingClient(false)
        }
    }

    const handleCancelOverview = () => {
        setOverviewData(mockProjectOverview)
        setIsEditingOverview(false)
    }

    const handleCancelBilling = () => {
        setBillingData(mockBillingInfo)
        setIsEditingBilling(false)
    }

    const handleCancelClient = () => {
        setClientData(mockClientInfo)
        setIsEditingClient(false)
    }

    const renderInfoRow = (label: string, value: string, className: string = '') => (
        <div className="flex justify-between items-center py-0.5">
            <span className="text-sm font-bold text-text-lg">{label}:</span>
            <span className={`text-sm font-normal text-text-lg ${className}`}>
                {value || '-'}
            </span>
        </div>
    )

    return (
        <div className="px-6 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                    {/* Overview Section */}
                    <div className="bg-white border-1 drop-shadow-md border-border-settings rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-base font-bold text-text-lg">Overview</h2>
                            {!isEditingOverview ? (
                                <button
                                    onClick={handleEditOverview}
                                    className="text-sm text-active-text hover:text-active-text cursor-pointer"
                                >
                                    Edit
                                </button>
                            ) : (
                                <div className="flex gap-2">
                                    <Button
                                        size="sm"
                                        color="primary"
                                        onPress={handleSaveOverview}
                                        isLoading={isSavingOverview}
                                        disabled={isSavingOverview}
                                    >
                                        Save
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="light"
                                        onPress={handleCancelOverview}
                                        disabled={isSavingOverview}
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            )}
                        </div>
                        <div className="space-y-4 max-w-2xs">
                            {isEditingOverview ? (
                                <>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Project name:</label>
                                        <Input
                                            value={overviewData.projectName}
                                            onChange={(e) => setOverviewData({ ...overviewData, projectName: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Project number:</label>
                                        <Input
                                            value={overviewData.projectNumber}
                                            onChange={(e) => setOverviewData({ ...overviewData, projectNumber: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Service:</label>
                                        <Input
                                            value={overviewData.service}
                                            onChange={(e) => setOverviewData({ ...overviewData, service: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Languages:</label>
                                        <Input
                                            value={overviewData.languages}
                                            onChange={(e) => setOverviewData({ ...overviewData, languages: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Progress:</label>
                                        <div className="flex items-center gap-2">
                                            <Input
                                                type="number"
                                                min="0"
                                                max="100"
                                                value={overviewData.progress.toString()}
                                                onChange={(e) => setOverviewData({ ...overviewData, progress: parseInt(e.target.value) || 0 })}
                                                size="sm"
                                                variant="bordered"
                                                className="w-20"
                                            />
                                            <span className="text-sm text-text-lg">%</span>
                                        </div>
                                        <Progress
                                            value={overviewData.progress}
                                            color="primary"
                                            className="w-full"
                                            size="md"
                                            showValueLabel={false}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Project Due Date:</label>
                                        <Input
                                            type="date"
                                            value={overviewData.dueDate}
                                            onChange={(e) => setOverviewData({ ...overviewData, dueDate: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                        />
                                    </div>
                                </>
                            ) : (
                                <>
                                    {renderInfoRow('Project name', overviewData.projectName)}
                                    {renderInfoRow('Project number', overviewData.projectNumber)}
                                    {renderInfoRow('Service', overviewData.service)}
                                    {renderInfoRow('Languages', overviewData.languages)}
                                    <div className="flex justify-between items-center py-0.5">
                                        <span className="text-sm font-bold text-text-lg">Progress:</span>
                                        <Progress
                                            value={overviewData.progress}
                                            color="primary"
                                            className="w-24"
                                            size="md"
                                            showValueLabel={false}
                                        />
                                    </div>
                                    {renderInfoRow('Project Due Date', overviewData.dueDate)}
                                </>
                            )}
                        </div>
                    </div>

                    {/* Quotes Section */}
                    <div className="bg-sidebar border-border-settings border-1 rounded-lg p-6">
                        <div className="flex items-start flex-col min-h-24">
                            <span className="text-base font-bold text-text-lg mr-2">Quotes</span>
                            <hr className="border-line-hr border-1 w-full" />
                        </div>
                        <div className="flex items-start flex-col min-h-24">
                            <span className="text-base font-bold text-text-lg mr-2">Invoices</span>
                            <hr className="border-line-hr border-1 w-full" />
                        </div>
                        <div className="flex items-start flex-col min-h-24">
                            <span className="text-base font-bold text-text-lg mr-2">Purchase Orders</span>
                            <hr className="border-line-hr border-1 w-full" />
                        </div>
                        <div className="flex items-start flex-col min-h-24">
                            <span className="text-base font-bold text-text-lg mr-2">Internal Notes</span>
                            <hr className="border-line-hr border-1 w-full" />
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    {/* Billings Section */}
                    <div className="bg-white border-1 drop-shadow-md border-border-settings rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-text-lg">Billings</h2>
                            {!isEditingBilling ? (
                                <button
                                    onClick={handleEditBilling}
                                    className="text-sm text-active-text hover:text-active-text cursor-pointer"
                                >
                                    Edit
                                </button>
                            ) : (
                                <div className="flex gap-2">
                                    <Button
                                        size="sm"
                                        color="primary"
                                        onPress={handleSaveBilling}
                                        isLoading={isSavingBilling}
                                        disabled={isSavingBilling}
                                    >
                                        Save
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="light"
                                        onPress={handleCancelBilling}
                                        disabled={isSavingBilling}
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            )}
                        </div>
                        <div className="space-y-4 ">
                            {isEditingBilling ? (
                                <>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Amount:</label>
                                        <Input
                                            value={billingData.amount}
                                            onChange={(e) => setBillingData({ ...billingData, amount: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                            placeholder="$0.00"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Profits:</label>
                                        <Input
                                            value={billingData.profits}
                                            onChange={(e) => setBillingData({ ...billingData, profits: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                            placeholder="$0.00"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Purchase Order:</label>
                                        <Input
                                            value={billingData.purchaseOrder}
                                            onChange={(e) => setBillingData({ ...billingData, purchaseOrder: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                            placeholder="PO-001"
                                        />
                                    </div>

                                </>
                            ) : (
                                <>
                                    <div className="text-lg flex font-bold text-text-lg min-h-35 justify-center items-center">
                                        {billingData.amount}
                                    </div>
                                    <div className='max-w-2xs'>
                                        {renderInfoRow('Profits', billingData.profits)}
                                        {renderInfoRow('Purchase Order', billingData.purchaseOrder)}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Clients Section */}
                    <div className="bg-white border-1 drop-shadow-md min-h-108 border-border-settings rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-text-lg">Clients</h2>
                            {!isEditingClient ? (
                                <button
                                    onClick={handleEditClient}
                                    className="text-sm text-active-text hover:text-active-text cursor-pointer"
                                >
                                    Edit
                                </button>
                            ) : (
                                <div className="flex gap-2">
                                    <Button
                                        size="sm"
                                        color="primary"
                                        onPress={handleSaveClient}
                                        isLoading={isSavingClient}
                                        disabled={isSavingClient}
                                    >
                                        Save
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="light"
                                        onPress={handleCancelClient}
                                        disabled={isSavingClient}
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            )}
                        </div>
                        <div className="space-y-4">
                            {isEditingClient ? (
                                <>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Client number:</label>
                                        <Input
                                            value={clientData.clientNumber}
                                            onChange={(e) => setClientData({ ...clientData, clientNumber: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                            placeholder="CLT-001"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Client name:</label>
                                        <Input
                                            value={clientData.clientName}
                                            onChange={(e) => setClientData({ ...clientData, clientName: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                            placeholder="Company Name"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Client type:</label>
                                        <Input
                                            value={clientData.clientType}
                                            onChange={(e) => setClientData({ ...clientData, clientType: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                            placeholder="Company/Individual"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Start date:</label>
                                        <Input
                                            type="date"
                                            value={clientData.startDate}
                                            onChange={(e) => setClientData({ ...clientData, startDate: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Email:</label>
                                        <Input
                                            type="email"
                                            value={clientData.email}
                                            onChange={(e) => setClientData({ ...clientData, email: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                            placeholder="client@example.com"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Total order numbers:</label>
                                        <Input
                                            value={clientData.totalOrderNumbers}
                                            onChange={(e) => setClientData({ ...clientData, totalOrderNumbers: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                            placeholder="0"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Total order amount:</label>
                                        <Input
                                            value={clientData.totalOrderAmount}
                                            onChange={(e) => setClientData({ ...clientData, totalOrderAmount: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                            placeholder="$0.00"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Payment Term:</label>
                                        <Input
                                            value={clientData.paymentTerm}
                                            onChange={(e) => setClientData({ ...clientData, paymentTerm: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                            placeholder="Net 30"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-lg">Payment Method:</label>
                                        <Input
                                            value={clientData.paymentMethod}
                                            onChange={(e) => setClientData({ ...clientData, paymentMethod: e.target.value })}
                                            size="sm"
                                            variant="bordered"
                                            placeholder="Credit Card/Bank Transfer"
                                        />
                                    </div>
                                </>
                            ) : (
                                <>
                                    {renderInfoRow('Client number', clientData.clientNumber)}
                                    {renderInfoRow('Client name', clientData.clientName)}
                                    {renderInfoRow('Client type', clientData.clientType)}
                                    {renderInfoRow('Start date', clientData.startDate)}
                                    {renderInfoRow('Email', clientData.email)}
                                    {renderInfoRow('Total order numbers', clientData.totalOrderNumbers)}
                                    {renderInfoRow('Total order amount', clientData.totalOrderAmount)}
                                    {renderInfoRow('Payment Term', clientData.paymentTerm)}
                                    {renderInfoRow('Payment Method', clientData.paymentMethod)}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
} 