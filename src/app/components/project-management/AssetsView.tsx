'use client'

import React, { useState, useEffect } from 'react'
import {
    Table,
    TableHeader,
    TableColumn,
    TableBody,
    TableRow,
    TableCell,
    Checkbox,
    Button,
    Select,
    SelectItem,
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    useDisclosure,
} from '@heroui/react'
import { GlossaryFile, Project, ReferenceFile, SpecialInstructions, TranslationMemoryFile, useProject } from '@/contexts/ProjectContext'

interface TranslationMemory {
    id: string
    name: string
    sourceLanguage: string
    targetLanguage: string
    threshold: string
    write: boolean
    disabled: boolean
    selected: boolean
}

interface Glossary {
    id: string
    name: string
    languages: string
    selected: boolean
}

interface ReferenceDocument {
    id: string
    name: string
    languages: string
    selected: boolean
}

interface SpecialInstruction {
    id: string
    name: string
    languages: string
    selected: boolean
}

interface AssetsViewProps {
    project?: Project
}


export default function AssetsView({ project }: AssetsViewProps) {
    const { 
        uploadTranslationMemories, 
        deleteTranslationMemories,
        uploadGlossaries,
        deleteGlossaries,
        uploadReferenceFiles,
        deleteReferenceFiles,
        uploadSpecialInstructions,
        deleteSpecialInstructions,
    } = useProject()
    
    const [translationMemories, setTranslationMemories] = useState<TranslationMemory[]>([])
    const [glossaries, setGlossaries] = useState<Glossary[]>([])
    const [referenceDocuments, setReferenceDocuments] = useState<ReferenceDocument[]>([])
    const [specialInstructions, setSpecialInstructions] = useState<SpecialInstruction[]>([])
    const [isUploading, setIsUploading] = useState(false)
    const [isDeletingTranslationMemories, setIsDeletingTranslationMemories] = useState(false)
    const [isDeletingGlossaries, setIsDeletingGlossaries] = useState(false)
    const [isDeletingReferenceFiles, setIsDeletingReferenceFiles] = useState(false)
    const [isDeletingSpecialInstructions, setIsDeletingSpecialInstructions] = useState(false)
    
    // File validation error states
    const [fileValidationErrors, setFileValidationErrors] = useState<string[]>([])
    const [showValidationErrors, setShowValidationErrors] = useState(false)

    // Modal state management
    const { isOpen, onOpen, onOpenChange } = useDisclosure()
    const { isOpen: isGlossaryOpen, onOpen: onGlossaryOpen, onOpenChange: onGlossaryOpenChange } = useDisclosure()
    const { isOpen: isReferenceOpen, onOpen: onReferenceOpen, onOpenChange: onReferenceOpenChange } = useDisclosure()
    const { isOpen: isInstructionOpen, onOpen: onInstructionOpen, onOpenChange: onInstructionOpenChange } = useDisclosure()

    const [selectedSubject, setSelectedSubject] = useState('Information Technology')
    const [selectedClient, setSelectedClient] = useState('Google')
    const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
    const [isDragOver, setIsDragOver] = useState(false)

    // Additional modal states
    const [glossaryFiles, setGlossaryFiles] = useState<File[]>([])
    const [referenceFiles, setReferenceFiles] = useState<File[]>([])
    const [isGlossaryDragOver, setIsGlossaryDragOver] = useState(false)
    const [isReferenceDragOver, setIsReferenceDragOver] = useState(false)

    // Special Instruction form states
    const [promptName, setPromptName] = useState('')
    const [promptText, setPromptText] = useState('')
    const [targetLanguage, setTargetLanguage] = useState('English')

    // Convert project data to display format
    useEffect(() => {
        if (project) {
            // Convert Translation Memories
            const translationMemoriesData: TranslationMemory[] = project.files.translationMemories.map((tm, index) => ({
                id: `${project.projectId}-tm-${index}`,
                name: tm.name,
                sourceLanguage: tm.sourceLanguage,
                targetLanguage: tm.targetLanguages.join(', '),
                threshold: '75%', // Default threshold
                write: false,
                disabled: false,
                selected: false
            }))
            setTranslationMemories(translationMemoriesData)

            // Convert Glossaries
            const glossariesData: Glossary[] = project.files.glossaries.map((glossary, index) => ({
                id: `${project.projectId}-glossary-${index}`,
                name: glossary.name,
                languages: `${glossary.sourceLanguage}, ${glossary.targetLanguages}`,
                selected: false
            }))
            setGlossaries(glossariesData)

            // Convert Reference Documents
            const referenceDocumentsData: ReferenceDocument[] = project.files.referenceFiles.map((ref, index) => ({
                id: `${project.projectId}-ref-${index}`,
                name: ref.name,
                languages: `${ref.sourceLanguage}, ${ref.targetLanguages.join(', ')}`,
                selected: false
            }))
            setReferenceDocuments(referenceDocumentsData)

            // Convert Special Instructions
            const specialInstructionsData: SpecialInstruction[] = project.specialInstructions.map((instruction, index) => ({
                id: `${project.projectId}-instruction-${index}`,
                name: instruction.name,
                languages: `${instruction.targetLanguage}`,
                selected: false
            }))
            setSpecialInstructions(specialInstructionsData)
        } else {
            // Reset to empty arrays if no project
            setTranslationMemories([])
            setGlossaries([])
            setReferenceDocuments([])
            setSpecialInstructions([])
        }
    }, [project])

    const handleThresholdChange = (id: string, threshold: string) => {
        setTranslationMemories(prev =>
            prev.map(tm => tm.id === id ? { ...tm, threshold } : tm)
        )
    }

    const handleWriteChange = (id: string, write: boolean) => {
        setTranslationMemories(prev =>
            prev.map(tm => tm.id === id ? { ...tm, write } : tm)
        )
    }

    const handleDisableChange = (id: string, disabled: boolean) => {
        setTranslationMemories(prev =>
            prev.map(tm => tm.id === id ? { ...tm, disabled } : tm)
        )
    }

    const handleGlossarySelect = (id: string, selected: boolean) => {
        setGlossaries(prev =>
            prev.map(glossary => glossary.id === id ? { ...glossary, selected } : glossary)
        )
    }

    const handleReferenceDocumentSelect = (id: string, selected: boolean) => {
        setReferenceDocuments(prev =>
            prev.map(referenceDocument => referenceDocument.id === id ? { ...referenceDocument, selected } : referenceDocument)
        )
    }

    const handleSpecialInstructionSelect = (id: string, selected: boolean) => {
        setSpecialInstructions(prev =>
            prev.map(specialInstruction => specialInstruction.id === id ? { ...specialInstruction, selected } : specialInstruction)
        )
    }

    const handleTranslationMemorySelect = (id: string, selected: boolean) => {
        setTranslationMemories(prev =>
            prev.map(tm => tm.id === id ? { ...tm, selected } : tm)
        )
    }

    // API Integration Functions
    const handleUploadTranslationMemories = async (files: File[]) => {
        if (!project?.projectId || files.length === 0) return
        
        setIsUploading(true)
        try {
            const response = await uploadTranslationMemories(project.projectId, files, false)
            // Update the translation memories with the new data
            const newTMs: TranslationMemory[] = response.translationMemories.map((tm: TranslationMemoryFile, index: number) => ({
                id: `${project.projectId}-tm-${index}`,
                name: tm.name,
                sourceLanguage: tm.sourceLanguage,
                targetLanguage: tm.targetLanguages.join(', '),
                threshold: '75%',
                write: false,
                disabled: false,
                selected: false
            }))
            setTranslationMemories(newTMs)
            onOpenChange() // Close modal
        } catch (error) {
            console.error('Failed to upload translation memories:', error)
        } finally {
            setIsUploading(false)
        }
    }

    const handleDeleteTranslationMemories = async () => {
        if (!project?.projectId) return
        
        const selectedTMs = translationMemories.filter(tm => tm.selected)
        if (selectedTMs.length === 0) return
        
        console.log('Selected TMs to delete:', selectedTMs)
        console.log('Project files.translationMemories:', project.files.translationMemories)
        
        setIsDeletingTranslationMemories(true)
        try {
            // Get the file paths from the original project data
            const filePaths = selectedTMs.map(tm => {
                const originalTM = project.files.translationMemories.find(original => original.name === tm.name)
                console.log(`Looking for TM: ${tm.name}, found:`, originalTM)
                return originalTM?.path || ''
            }).filter(path => path)
            
            console.log('File paths to delete:', filePaths)
            
            if (filePaths.length === 0) {
                console.log('No valid file paths found, aborting delete')
                return
            }
            
            const response = await deleteTranslationMemories(project.projectId, filePaths)
            console.log('Delete response:', response)
            
            // Update local state with the remaining items from the response
            const remainingTMs: TranslationMemory[] = (response.translationMemories || []).map((tm: TranslationMemoryFile, index: number) => ({
                id: `${project.projectId}-tm-${index}`,
                name: tm.name,
                sourceLanguage: tm.sourceLanguage,
                targetLanguage: tm.targetLanguages.join(', '),
                threshold: '75%',
                write: false,
                disabled: false,
                selected: false
            }))
            console.log('Remaining TMs after delete:', remainingTMs)
            setTranslationMemories(remainingTMs)
        } catch (error) {
            console.error('Failed to delete translation memories:', error)
        } finally {
            setIsDeletingTranslationMemories(false)
        }
    }

    const handleSave = () => {
        if (uploadedFiles.length > 0) {
            handleUploadTranslationMemories(uploadedFiles)
        } else {
            onOpenChange()
        }
    }

    const handleFiles = (files: FileList | null) => {
        if (files) {
            const fileArray = Array.from(files)
            const { validFiles, errors } = validateFiles(fileArray, 'translation_memory')
            
            if (validFiles.length > 0) {
                setUploadedFiles(prev => [...prev, ...validFiles])
            }
            
            if (errors.length > 0) {
                setFileValidationErrors(prev => [...prev, ...errors])
                setShowValidationErrors(true)
                // Auto-hide errors after 5 seconds
                setTimeout(() => setShowValidationErrors(false), 5000)
            }
        }
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(true)
    }

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(false)
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(false)
        handleFiles(e.dataTransfer.files)
    }

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleFiles(e.target.files)
    }

    const removeFile = (index: number) => {
        setUploadedFiles(prev => prev.filter((_, i) => i !== index))
    }

    // File validation functions
    const validateFile = (file: File, fileType: 'translation_memory' | 'glossary' | 'reference' | 'special_instruction'): { isValid: boolean; error?: string } => {
        // File size validation (10MB limit)
        const maxSize = 10 * 1024 * 1024 // 10MB
        if (file.size > maxSize) {
            return { isValid: false, error: `${file.name} is too large. Maximum size is 10MB.` }
        }

        // File extension validation
        const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()
        
        let allowedExtensions: string[] = []
        switch (fileType) {
            case 'translation_memory':
                allowedExtensions = ['.tmx', '.sdltm']
                break
            case 'glossary':
                allowedExtensions = ['.csv', '.xlsx']
                break
            case 'reference':
                allowedExtensions = ['.xliff', '.mqxliff','sdlxliff','.pdf', '.doc', '.docx', '.txt', '.rtf', '.odt', '.jpg', '.jpeg', '.png', '.gif']
                break
            case 'special_instruction':
                allowedExtensions = ['.txt', '.doc', '.docx', '.pdf']
                break
        }

        if (!allowedExtensions.includes(fileExtension)) {
            return { 
                isValid: false, 
                error: `${file.name} has an invalid file type. Allowed types: ${allowedExtensions.join(', ')}` 
            }
        }

        return { isValid: true }
    }

    const validateFiles = (files: File[], fileType: 'translation_memory' | 'glossary' | 'reference' | 'special_instruction'): { validFiles: File[]; errors: string[] } => {
        const validFiles: File[] = []
        const errors: string[] = []

        files.forEach(file => {
            const validation = validateFile(file, fileType)
            if (validation.isValid) {
                validFiles.push(file)
            } else {
                errors.push(validation.error || 'Unknown validation error')
            }
        })

        return { validFiles, errors }
    }

    const clearValidationErrors = () => {
        setFileValidationErrors([])
        setShowValidationErrors(false)
    }

    // Additional file handling functions
    const handleGlossaryFiles = (files: FileList | null) => {
        if (files) {
            const fileArray = Array.from(files)
            const { validFiles, errors } = validateFiles(fileArray, 'glossary')
            
            if (validFiles.length > 0) {
                setGlossaryFiles(prev => [...prev, ...validFiles])
            }
            
            if (errors.length > 0) {
                setFileValidationErrors(prev => [...prev, ...errors])
                setShowValidationErrors(true)
                setTimeout(() => setShowValidationErrors(false), 5000)
            }
        }
    }

    const handleReferenceFiles = (files: FileList | null) => {
        if (files) {
            const fileArray = Array.from(files)
            const { validFiles, errors } = validateFiles(fileArray, 'reference')
            
            if (validFiles.length > 0) {
                setReferenceFiles(prev => [...prev, ...validFiles])
            }
            
            if (errors.length > 0) {
                setFileValidationErrors(prev => [...prev, ...errors])
                setShowValidationErrors(true)
                setTimeout(() => setShowValidationErrors(false), 5000)
            }
        }
    }

    const handleGlossaryDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsGlossaryDragOver(true)
    }

    const handleGlossaryDragLeave = (e: React.DragEvent) => {
        e.preventDefault()
        setIsGlossaryDragOver(false)
    }

    const handleGlossaryDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsGlossaryDragOver(false)
        handleGlossaryFiles(e.dataTransfer.files)
    }

    const handleReferenceDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsReferenceDragOver(true)
    }

    const handleReferenceDragLeave = (e: React.DragEvent) => {
        e.preventDefault()
        setIsReferenceDragOver(false)
    }

    const handleReferenceDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsReferenceDragOver(false)
        handleReferenceFiles(e.dataTransfer.files)
    }

    const handleGlossaryFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleGlossaryFiles(e.target.files)
    }

    const handleReferenceFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleReferenceFiles(e.target.files)
    }

    const removeGlossaryFile = (index: number) => {
        setGlossaryFiles(prev => prev.filter((_, i) => i !== index))
    }

    const removeReferenceFile = (index: number) => {
        setReferenceFiles(prev => prev.filter((_, i) => i !== index))
    }

    const handleGlossarySave = async () => {
        if (glossaryFiles.length > 0) {
            if (!project?.projectId) return
            
            setIsUploading(true)
            try {
                const response = await uploadGlossaries(project.projectId, glossaryFiles, false)
                // Update the glossaries with the new data
                const newGlossaries: Glossary[] = response.glossaries.map((glossary: GlossaryFile, index: number) => ({   
                    id: `${project.projectId}-glossary-${index}`,
                    name: glossary.name,
                    languages: `${glossary.sourceLanguage}, ${glossary.targetLanguages?.join(', ') || ''}`,
                    selected: false
                }))
                setGlossaries(newGlossaries)
                onGlossaryOpenChange()
            } catch (error) {
                console.error('Failed to upload glossaries:', error)
            } finally {
                setIsUploading(false)
            }
        } else {
            onGlossaryOpenChange()
        }
    }

    const handleDeleteGlossaries = async () => {
        if (!project?.projectId) return
        
        const selectedGlossaries = glossaries.filter(glossary => glossary.selected)
        if (selectedGlossaries.length === 0) return
        
        setIsDeletingGlossaries(true)
        try {
            // Get the file paths from the original project data
            const filePaths = selectedGlossaries.map(glossary => {
                const originalGlossary = project.files.glossaries.find(original => original.name === glossary.name)
                return originalGlossary?.path || ''
            }).filter(path => path)
            
            if (filePaths.length === 0) return
            
            const response = await deleteGlossaries(project.projectId, filePaths)
            
            // Update local state with the remaining items from the response
            const remainingGlossaries: Glossary[] = (response.glossaries || []).map((glossary: GlossaryFile, index: number) => ({
                id: `${project.projectId}-glossary-${index}`,
                name: glossary.name,
                languages: `${glossary.sourceLanguage}, ${glossary.targetLanguages?.join(', ') || ''}`,
                selected: false
            }))
            setGlossaries(remainingGlossaries)
        } catch (error) {
            console.error('Failed to delete glossaries:', error)
        } finally {
            setIsDeletingGlossaries(false)
        }
    }

    const handleReferenceSave = async () => {
        if (referenceFiles.length > 0) {
            if (!project?.projectId) return
            
            setIsUploading(true)
            try {
                const response = await uploadReferenceFiles(project.projectId, referenceFiles, false)
                // Update the reference documents with the new data
                const newRefs: ReferenceDocument[] = response.referenceFiles.map((ref: ReferenceFile, index: number) => ({
                    id: `${project.projectId}-ref-${index}`,
                    name: ref.name,
                    languages: `${ref.sourceLanguage}, ${ref.targetLanguages?.join(', ') || ''}`,
                    selected: false
                }))
                setReferenceDocuments(newRefs)
                onReferenceOpenChange()
            } catch (error) {
                console.error('Failed to upload reference files:', error)
            } finally {
                setIsUploading(false)
            }
        } else {
            onReferenceOpenChange()
        }
    }

    const handleDeleteReferenceFiles = async () => {
        if (!project?.projectId) return
        
        const selectedRefs = referenceDocuments.filter(ref => ref.selected)
        if (selectedRefs.length === 0) return
        
        setIsDeletingReferenceFiles(true)
        try {
            // Get the file paths from the original project data
            const filePaths = selectedRefs.map(ref => {
                const originalRef = project.files.referenceFiles.find(original => original.name === ref.name)
                return originalRef?.path || ''
            }).filter(path => path)
            
            if (filePaths.length === 0) return
            
            const response = await deleteReferenceFiles(project.projectId, filePaths)
            
            // Update local state with the remaining items from the response
            const remainingRefs: ReferenceDocument[] = (response.referenceFiles || []).map((ref: ReferenceFile, index: number) => ({
                id: `${project.projectId}-ref-${index}`,
                name: ref.name,
                languages: `${ref.sourceLanguage}, ${ref.targetLanguages?.join(', ') || ''}`,
                selected: false
            }))
            setReferenceDocuments(remainingRefs)
        } catch (error) {
            console.error('Failed to delete reference files:', error)
        } finally {
            setIsDeletingReferenceFiles(false)
        }
    }

    const handleSpecialInstructionFormSave = async () => {
        if (!project?.projectId || !promptName.trim() || !promptText.trim()) return
        
        setIsUploading(true)
        try {
            const response = await uploadSpecialInstructions(project.projectId, promptText, promptName, targetLanguage, false)
            // Update the special instructions with the new data
            const newInstructions: SpecialInstruction[] = response.items.map((instruction: SpecialInstructions, index: number) => ({
                id: `${project.projectId}-instruction-${index}`,
                name: instruction.name,
                languages: `${instruction.targetLanguage}`,
                selected: false
            }))
            setSpecialInstructions(newInstructions)
            
            // Reset form
            setPromptName('')
            setPromptText('')
            setTargetLanguage('English')
            
            onInstructionOpenChange()
        } catch (error) {
            console.error('Failed to save special instruction:', error)
        } finally {
            setIsUploading(false)
        }
    }

    const handleDeleteSpecialInstructions = async () => {
        if (!project?.projectId) return
        
        const selectedInstructions = specialInstructions.filter(instruction => instruction.selected)
        if (selectedInstructions.length === 0) return
        
        setIsDeletingSpecialInstructions(true)
        try {
            // Get the IDs from the original project data
            const ids = selectedInstructions.map(instruction => {
                const originalInstruction = project.specialInstructions.find(original => original.name === instruction.name)
                return originalInstruction?.id || ''
            }).filter(id => id)
            
            if (ids.length === 0) return
            
            const response = await deleteSpecialInstructions(project.projectId, ids)
            
            // Update local state with the remaining items from the response
            const remainingInstructions: SpecialInstruction[] = response.items.map((instruction: SpecialInstructions, index: number) => ({
                id: `${project.projectId}-instruction-${index}`,
                name: instruction.name,
                languages: `${instruction.targetLanguage}`,
                selected: false
            }))
            setSpecialInstructions(remainingInstructions)
        } catch (error) {
            console.error('Failed to delete special instructions:', error)
        } finally {
            setIsDeletingSpecialInstructions(false)
        }
    }

    // Show loading state if no project data
    if (!project) {
        return (
            <div className="py-6 space-y-8">
                <div className="text-center text-gray-500">
                    <p>No project data available</p>
                </div>
            </div>
        )
    }

    return (
        <div className="py-6 space-y-8">
            {/* File Validation Error Display */}
            {showValidationErrors && fileValidationErrors.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-red-800">
                                File Validation Errors
                            </h3>
                            <div className="mt-2 text-sm text-red-700">
                                <ul className="list-disc pl-5 space-y-1">
                                    {fileValidationErrors.map((error, index) => (
                                        <li key={index}>{error}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-4">
                                <button
                                    onClick={clearValidationErrors}
                                    className="bg-red-100 px-2 py-1 rounded text-sm text-red-800 hover:bg-red-200"
                                >
                                    Dismiss
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            <h2 className="text-lg font-semibold text-gray-900">Translation Memories</h2>
            {/* Translation Memories Section */}
            <div className="bg-white mx-auto border border-gray-200 rounded-lg p-0 w-5/6">

                <div className="flex items-center bg-bg-file-dev justify-start pb-1 ps-4 pt-2">

                    <div className="flex items-center gap-3">
                        <Button
                            color="primary"
                            variant="solid"
                            size="sm"
                            className="px-2 rounded-full text-white"
                            aria-label="Add"
                            onPress={onOpen}
                        >
                            ADD
                        </Button>
                        <Button
                            color="primary"
                            variant="solid"
                            size="sm"
                            className="px-2 rounded-full text-white"
                            aria-label="Update"
                        >
                            UPDATE
                        </Button>
                        <Button
                            color="primary"
                            variant="solid"
                            size="sm"
                            className="px-2 rounded-full text-white"
                            aria-label="Export"
                        >
                            EXPORT
                        </Button>
                        <Button
                            color="primary"
                            variant="solid"
                            size="sm"
                            className="px-2 rounded-full text-white"
                            aria-label="Delete"
                            onPress={handleDeleteTranslationMemories}
                            isLoading={isDeletingTranslationMemories}
                            isDisabled={!translationMemories.some(tm => tm.selected)}
                        >
                            DELETE
                        </Button>

                        {/* <Button
                            color="default"
                            variant="bordered"
                            size="sm"
                            className="px-6 rounded-full bg-white"
                            onPress={handleSaveTranslationMemories}
                        >
                            SAVE
                        </Button> */}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <Table aria-label="Translation Memories table" className='rounded-none' >
                        <TableHeader className='font-semibold text-sm text-text-assets'>
                            <TableColumn className="w-8"> </TableColumn>
                            <TableColumn>Name</TableColumn>
                            <TableColumn>Source language</TableColumn>
                            <TableColumn>Target language</TableColumn>
                            <TableColumn>Threshold</TableColumn>
                            <TableColumn>Write</TableColumn>
                            <TableColumn>Disable</TableColumn>
                        </TableHeader>
                        <TableBody>
                            {translationMemories.length > 0 ? (
                                translationMemories.map((tm) => (
                                    <TableRow key={tm.id}>
                                        <TableCell className="text-center align-middle">
                                            <div className="flex justify-center items-center h-full">
                                                <Checkbox
                                                    isSelected={tm.selected}
                                                    onValueChange={(checked) => handleTranslationMemorySelect(tm.id, checked)}
                                                    size="sm"
                                                />
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-sm text-text-lg">{tm.name}</span>
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-sm text-text-lg">{tm.sourceLanguage}</span>
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-sm text-text-lg">{tm.targetLanguage}</span>
                                        </TableCell>
                                        <TableCell>
                                            <Select
                                                selectedKeys={[tm.threshold]}
                                                onSelectionChange={(keys) => handleThresholdChange(tm.id, Array.from(keys)[0] as string)}
                                                size="sm"
                                                className="w-28"
                                                classNames={{
                                                    mainWrapper: "border-border-settings border-1 rounded-sm bg-white text-sm text-text-lg cursor-point",
                                                    trigger: "bg-white text-sm text-text-lg cursor-pointer",
                                                    base: "bg-white text-sm text-text-lg cursor-pointer",
                                                }}
                                            >
                                                <SelectItem key="50%">50%</SelectItem>
                                                <SelectItem key="60%">60%</SelectItem>
                                                <SelectItem key="70%">70%</SelectItem>
                                                <SelectItem key="75%">75%</SelectItem>
                                                <SelectItem key="80%">80%</SelectItem>
                                                <SelectItem key="85%">85%</SelectItem>
                                                <SelectItem key="90%">90%</SelectItem>
                                                <SelectItem key="95%">95%</SelectItem>
                                            </Select>
                                        </TableCell>
                                        <TableCell>
                                            <Checkbox
                                                isSelected={tm.write}
                                                onValueChange={(checked) => handleWriteChange(tm.id, checked)}
                                                size="sm"
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Checkbox
                                                isSelected={tm.disabled}
                                                onValueChange={(checked) => handleDisableChange(tm.id, checked)}
                                                size="sm"
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                                        No translation memories found
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Glossaries</h2>
            {/* Glossaries Section */}
            <div className="bg-white mx-auto border border-gray-200 rounded-lg p-0 w-5/6">
                <div className="flex items-center bg-bg-file-dev justify-start pb-1 ps-4 pt-2">
                    <Button
                        color="primary"
                        variant="solid"
                        size="sm"
                        className="px-2 rounded-full text-white"
                        aria-label="Add"
                        onPress={onGlossaryOpen}
                    >
                        ADD
                    </Button>
                    <Button
                        color="primary"
                        variant="solid"
                        size="sm"
                        className="px-2 rounded-full text-white"
                        aria-label="Update"
                    >
                        UPDATE
                    </Button>
                    <Button
                        color="primary"
                        variant="solid"
                        size="sm"
                        className="px-2 rounded-full text-white"
                        aria-label="Export"
                    >
                        EXPORT
                    </Button>
                    <Button
                        color="primary"
                        variant="solid"
                        size="sm"
                        className="px-2 rounded-full text-white"
                        aria-label="Delete"
                        onPress={handleDeleteGlossaries}
                        isLoading={isDeletingGlossaries}
                        isDisabled={!glossaries.some(glossary => glossary.selected)}
                    >
                        DELETE
                    </Button>

                </div>

                <div className="overflow-x-auto">
                    <Table aria-label="Glossaries table" >
                        <TableHeader className='font-semibold text-sm text-text-assets'>
                            <TableColumn className="w-8"> </TableColumn>
                            <TableColumn className="">Name</TableColumn>
                            <TableColumn className="">Languages</TableColumn>
                        </TableHeader>
                        <TableBody >
                            {glossaries.length > 0 ? (
                                glossaries.map((glossary) => (
                                    <TableRow key={glossary.id}>
                                        <TableCell className="items-center justify-center flex">
                                            <Checkbox
                                                isSelected={glossary.selected}
                                                onValueChange={(checked) => handleGlossarySelect(glossary.id, checked)}
                                                size="sm"
                                            />
                                        </TableCell>
                                        <TableCell >
                                            <span className="text-sm text-text-lg">{glossary.name}</span>
                                        </TableCell>
                                        <TableCell >
                                            <span className="text-sm text-text-lg">{glossary.languages}</span>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={3} className="text-center py-8 text-gray-500">
                                        No glossaries found
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>

            <h2 className="text-lg font-semibold text-gray-900">Reference Documents</h2>
            {/* Reference Documents Section */}
            <div className="bg-white mx-auto border border-gray-200 rounded-lg p-0 w-5/6">
                <div className="flex items-center bg-bg-file-dev justify-start pb-1 ps-4 pt-2">

                    <Button
                        color="primary"
                        variant="solid"
                        size="sm"
                        className="px-2 rounded-full text-white"
                        aria-label="Add"
                        onPress={onReferenceOpen}
                    >
                        ADD
                    </Button>
                    <Button
                        color="primary"
                        variant="solid"
                        size="sm"
                        className="px-2 rounded-full text-white"
                        aria-label="Update"
                    >
                        UPDATE
                    </Button>
                    <Button
                        color="primary"
                        variant="solid"
                        size="sm"
                        className="px-2 rounded-full text-white"
                        aria-label="Export"
                    >
                        EXPORT
                    </Button>
                    <Button
                        color="primary"
                        variant="solid"
                        size="sm"
                        className="px-2 rounded-full text-white"
                        aria-label="Delete"
                        onPress={handleDeleteReferenceFiles}
                        isLoading={isDeletingReferenceFiles}
                        isDisabled={!referenceDocuments.some(ref => ref.selected)}
                    >
                        DELETE
                    </Button>

                </div>

                <div className="overflow-x-auto">
                    <Table aria-label="Reference Documents table" >
                        <TableHeader className='font-semibold text-sm text-text-assets'>
                            <TableColumn className="w-8"> </TableColumn>
                            <TableColumn className="">Name</TableColumn>
                            <TableColumn className="">Languages</TableColumn>
                        </TableHeader>
                        <TableBody >
                            {referenceDocuments.length > 0 ? (
                                referenceDocuments.map((referenceDocument) => (
                                    <TableRow key={referenceDocument.id}>
                                        <TableCell className="items-center justify-center flex">
                                            <Checkbox
                                                isSelected={referenceDocument.selected}
                                                onValueChange={(checked) => handleReferenceDocumentSelect(referenceDocument.id, checked)}
                                                size="sm"
                                            />
                                        </TableCell>
                                        <TableCell >
                                            <span className="text-sm text-text-lg">{referenceDocument.name}</span>
                                        </TableCell>
                                        <TableCell >
                                            <span className="text-sm text-text-lg">{referenceDocument.languages}</span>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={3} className="text-center py-8 text-gray-500">
                                        No reference documents found
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>

            <h2 className="text-lg font-semibold text-gray-900">Special Instructions</h2>
            {/* Special Instructions Section */}
            <div className="bg-white mx-auto border border-gray-200 rounded-lg p-0 w-5/6">
                <div className="flex items-center bg-bg-file-dev justify-start pb-1 ps-4 pt-2">

                    <Button
                        color="primary"
                        variant="solid"
                        size="sm"
                        className="px-2 rounded-full text-white"
                        aria-label="Add"
                        onPress={onInstructionOpen}
                    >
                        ADD
                    </Button>
                    <Button
                        color="primary"
                        variant="solid"
                        size="sm"
                        className="px-2 rounded-full text-white"
                        aria-label="Update"
                    >
                        UPDATE
                    </Button>
                    <Button
                        color="primary"
                        variant="solid"
                        size="sm"
                        className="px-2 rounded-full text-white"
                        aria-label="Export"
                    >
                        EXPORT
                    </Button>
                    <Button
                        color="primary"
                        variant="solid"
                        size="sm"
                        className="px-2 rounded-full text-white"
                        aria-label="Delete"
                        onPress={handleDeleteSpecialInstructions}
                        isLoading={isDeletingSpecialInstructions}
                        isDisabled={!specialInstructions.some(instruction => instruction.selected)}
                    >
                        DELETE
                    </Button>

                </div>

                <div className="overflow-x-auto">
                    <Table aria-label="Special Instructions table" >
                        <TableHeader className='font-semibold text-sm text-text-assets'>
                            <TableColumn className="w-8"> </TableColumn>
                            <TableColumn className="">Name</TableColumn>
                            <TableColumn className="">Languages</TableColumn>
                        </TableHeader>
                        <TableBody >
                            {specialInstructions.length > 0 ? (
                                specialInstructions.map((specialInstruction) => (
                                    <TableRow key={specialInstruction.id}>
                                        <TableCell className="items-center justify-center flex">
                                            <Checkbox
                                                isSelected={specialInstruction.selected}
                                                onValueChange={(checked) => handleSpecialInstructionSelect(specialInstruction.id, checked)}
                                                size="sm"
                                            />
                                        </TableCell>
                                        <TableCell >
                                            <span className="text-sm text-text-lg">{specialInstruction.name}</span>
                                        </TableCell>
                                        <TableCell >
                                            <span className="text-sm text-text-lg">{specialInstruction.languages}</span>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={3} className="text-center py-8 text-gray-500">
                                        No special instructions found
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>

            {/* New Translation Memory Modal */}
            <Modal
                isOpen={isOpen}
                onOpenChange={onOpenChange}
                size="2xl"
                placement="center"
                classNames={{
                    base: "bg-white",
                    header: "border-b border-gray-200",
                    body: "py-6",
                    footer: "border-t border-gray-200"
                }}
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <h3 className="text-lg font-semibold text-gray-900">New Translation Memory</h3>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                {/* File Upload Area */}
                                <div
                                    className={`border-2 w-1/2 h-1/3 mx-auto border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${isDragOver
                                        ? 'border-blue-400 bg-blue-50'
                                        : 'border-gray-300 hover:border-gray-400'
                                        }`}
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                    onClick={() => document.getElementById('file-input')?.click()}
                                >
                                    <div className="flex flex-col items-center space-y-4">
                                        {/* Cloud Upload Icon */}
                                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-gray-600 font-medium">Drop files here</p>
                                            <p className="text-gray-500 text-sm mt-1">OR</p>
                                            <button
                                                type="button"
                                                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    document.getElementById('file-input')?.click()
                                                }}
                                            >
                                                Browse files
                                            </button>
                                        </div>
                                    </div>

                                    {/* Hidden file input */}
                                    <input
                                        id="file-input"
                                        type="file"
                                        multiple
                                        className="hidden"
                                        onChange={handleFileInput}
                                        accept=".tmx,.txt,.csv,.xlsx,.xls,.doc,.docx"
                                    />
                                </div>

                                {/* File List */}
                                {uploadedFiles.length > 0 && (
                                    <div className="mt-4">
                                        <h4 className="text-sm font-medium text-gray-700 mb-2">Uploaded Files:</h4>
                                        <div className="space-y-2">
                                            {uploadedFiles.map((file, index) => (
                                                <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded border">
                                                    <div className="flex items-center space-x-2">
                                                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                        </svg>
                                                        <span className="text-sm text-gray-700">{file.name}</span>
                                                        <span className="text-xs text-gray-500">({(file.size / 1024).toFixed(1)} KB)</span>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFile(index)}
                                                        className="text-red-500 hover:text-red-700 text-sm"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Subject and Client Dropdowns */}
                                <div className="flex gap-4 mt-6">
                                    <div className="flex-1">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                                        <Select
                                            selectedKeys={[selectedSubject]}
                                            onSelectionChange={(keys) => setSelectedSubject(Array.from(keys)[0] as string)}
                                            size="sm"
                                            className="w-full"
                                            classNames={{
                                                mainWrapper: "border border-gray-300 rounded-sm bg-white",
                                                trigger: "bg-white text-sm",
                                                base: "bg-white text-sm",
                                            }}
                                        >
                                            <SelectItem key="Information Technology">Information Technology</SelectItem>
                                            <SelectItem key="Healthcare">Healthcare</SelectItem>
                                            <SelectItem key="Finance">Finance</SelectItem>
                                            <SelectItem key="Legal">Legal</SelectItem>
                                            <SelectItem key="Marketing">Marketing</SelectItem>
                                        </Select>
                                    </div>
                                    <div className="flex-1">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Client</label>
                                        <Select
                                            selectedKeys={[selectedClient]}
                                            onSelectionChange={(keys) => setSelectedClient(Array.from(keys)[0] as string)}
                                            size="sm"
                                            className="w-full"
                                            classNames={{
                                                mainWrapper: "border border-gray-300 rounded-sm bg-white",
                                                trigger: "bg-white text-sm",
                                                base: "bg-white text-sm",
                                            }}
                                        >
                                            <SelectItem key="Google">Google</SelectItem>
                                            <SelectItem key="Microsoft">Microsoft</SelectItem>
                                            <SelectItem key="Apple">Apple</SelectItem>
                                            <SelectItem key="Amazon">Amazon</SelectItem>
                                            <SelectItem key="Meta">Meta</SelectItem>
                                        </Select>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button
                                    color="primary"
                                    variant="solid"
                                    onPress={onClose}
                                    className="bg-blue-600 text-white"
                                >
                                    CANCEL
                                </Button>
                                <Button
                                    color="primary"
                                    variant="solid"
                                    onPress={handleSave}
                                    className="bg-blue-600 text-white"
                                    isLoading={isUploading}
                                    isDisabled={uploadedFiles.length === 0}
                                >
                                    SAVE
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* New Glossary Modal */}
            <Modal
                isOpen={isGlossaryOpen}
                onOpenChange={onGlossaryOpenChange}
                size="2xl"
                placement="center"
                classNames={{
                    base: "bg-white",
                    header: "border-b border-gray-200",
                    body: "py-6",
                    footer: "border-t border-gray-200"
                }}
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <h3 className="text-lg font-semibold text-gray-900">New Glossary</h3>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                {/* File Upload Area */}
                                <div
                                    className={`border-2 w-1/2 h-1/3 mx-auto border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${isGlossaryDragOver
                                        ? 'border-blue-400 bg-blue-50'
                                        : 'border-gray-300 hover:border-gray-400'
                                        }`}
                                    onDragOver={handleGlossaryDragOver}
                                    onDragLeave={handleGlossaryDragLeave}
                                    onDrop={handleGlossaryDrop}
                                    onClick={() => document.getElementById('glossary-file-input')?.click()}
                                >
                                    <div className="flex flex-col items-center space-y-4">
                                        {/* Cloud Upload Icon */}
                                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-gray-600 font-medium">Drop files here</p>
                                            <p className="text-gray-500 text-sm mt-1">OR</p>
                                            <button
                                                type="button"
                                                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    document.getElementById('glossary-file-input')?.click()
                                                }}
                                            >
                                                Browse files
                                            </button>
                                        </div>
                                    </div>

                                    {/* Hidden file input */}
                                    <input
                                        id="glossary-file-input"
                                        type="file"
                                        multiple
                                        className="hidden"
                                        onChange={handleGlossaryFileInput}
                                        accept=".csv,.xlsx,.xls,.txt"
                                    />
                                </div>

                                {/* File List */}
                                {glossaryFiles.length > 0 && (
                                    <div className="mt-4">
                                        <h4 className="text-sm font-medium text-gray-700 mb-2">Uploaded Files:</h4>
                                        <div className="space-y-2">
                                            {glossaryFiles.map((file, index) => (
                                                <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded border">
                                                    <div className="flex items-center space-x-2">
                                                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                        </svg>
                                                        <span className="text-sm text-gray-700">{file.name}</span>
                                                        <span className="text-xs text-gray-500">({(file.size / 1024).toFixed(1)} KB)</span>
                                                    </div>
                                                    <button
                                                        onClick={() => removeGlossaryFile(index)}
                                                        className="text-red-500 hover:text-red-700 text-sm"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button
                                    color="primary"
                                    variant="solid"
                                    onPress={onClose}
                                    className="bg-blue-600 text-white"
                                >
                                    CANCEL
                                </Button>
                                <Button
                                    color="primary"
                                    variant="solid"
                                    onPress={handleGlossarySave}
                                    className="bg-blue-600 text-white"
                                    isLoading={isUploading}
                                    isDisabled={glossaryFiles.length === 0}
                                >
                                    SAVE
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* New Reference Document Modal */}
            <Modal
                isOpen={isReferenceOpen}
                onOpenChange={onReferenceOpenChange}
                size="2xl"
                placement="center"
                classNames={{
                    base: "bg-white",
                    header: "border-b border-gray-200",
                    body: "py-6",
                    footer: "border-t border-gray-200"
                }}
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <h3 className="text-lg font-semibold text-gray-900">New Reference Document</h3>
                            </ModalHeader>
                            <ModalBody>
                                {/* File Upload Area */}
                                <div
                                    className={`border-2 w-1/2 h-1/3 mx-auto border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${isReferenceDragOver
                                        ? 'border-blue-400 bg-blue-50'
                                        : 'border-gray-300 hover:border-gray-400'
                                        }`}
                                    onDragOver={handleReferenceDragOver}
                                    onDragLeave={handleReferenceDragLeave}
                                    onDrop={handleReferenceDrop}
                                    onClick={() => document.getElementById('reference-file-input')?.click()}
                                >
                                    <div className="flex flex-col items-center space-y-4">
                                        {/* Cloud Upload Icon */}
                                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-gray-600 font-medium">Drop files here</p>
                                            <p className="text-gray-500 text-sm mt-1">OR</p>
                                            <button
                                                type="button"
                                                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    document.getElementById('reference-file-input')?.click()
                                                }}
                                            >
                                                Browse files
                                            </button>
                                        </div>
                                    </div>

                                    {/* Hidden file input */}
                                    <input
                                        id="reference-file-input"
                                        type="file"
                                        multiple
                                        className="hidden"
                                        onChange={handleReferenceFileInput}
                                        accept=".pdf,.doc,.docx,.txt,.rtf"
                                    />
                                </div>

                                {/* File List */}
                                {referenceFiles.length > 0 && (
                                    <div className="mt-4">
                                        <h4 className="text-sm font-medium text-gray-700 mb-2">Uploaded Files:</h4>
                                        <div className="space-y-2">
                                            {referenceFiles.map((file, index) => (
                                                <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded border">
                                                    <div className="flex items-center space-x-2">
                                                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                        </svg>
                                                        <span className="text-sm text-gray-700">{file.name}</span>
                                                        <span className="text-xs text-gray-500">({(file.size / 1024).toFixed(1)} KB)</span>
                                                    </div>
                                                    <button
                                                        onClick={() => removeReferenceFile(index)}
                                                        className="text-red-500 hover:text-red-700 text-sm"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button
                                    color="primary"
                                    variant="solid"
                                    onPress={onClose}
                                    className="bg-blue-600 text-white"
                                >
                                    CANCEL
                                </Button>
                                <Button
                                    color="primary"
                                    variant="solid"
                                    onPress={handleReferenceSave}
                                    className="bg-blue-600 text-white"
                                    isLoading={isUploading}
                                    isDisabled={referenceFiles.length === 0}
                                >
                                    SAVE
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* New Special Instruction Modal */}
            <Modal
                isOpen={isInstructionOpen}
                onOpenChange={onInstructionOpenChange}
                size="lg"
                placement="center"
                classNames={{
                    base: "bg-white",
                    header: "border-b border-gray-200",
                    body: "py-6",
                    footer: "border-t border-gray-200"
                }}
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <h3 className="text-lg font-semibold text-gray-900">New Special Instructions</h3>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-6">
                                    {/* Prompt name field */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Prompt name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={promptName}
                                            onChange={(e) => setPromptName(e.target.value)}
                                            placeholder="Prompt name"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    {/* Prompt for output adjustment textarea */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Prompt for output adjustment
                                        </label>
                                        <textarea
                                            value={promptText}
                                            onChange={(e) => setPromptText(e.target.value)}
                                            placeholder="Insert prompt for output adjustment"
                                            rows={6}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                        />
                                    </div>

                                    {/* Target Language dropdown */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Target Language <span className="text-red-500">*</span>
                                        </label>
                                        <Select
                                            selectedKeys={[targetLanguage]}
                                            onSelectionChange={(keys) => setTargetLanguage(Array.from(keys)[0] as string)}
                                            size="sm"
                                            className="w-full"
                                            classNames={{
                                                mainWrapper: "border border-gray-300 rounded-sm bg-white",
                                                trigger: "bg-white text-sm",
                                                base: "bg-white text-sm",
                                            }}
                                        >
                                            <SelectItem key="English">English</SelectItem>
                                            <SelectItem key="Spanish">Spanish</SelectItem>
                                            <SelectItem key="French">French</SelectItem>
                                            <SelectItem key="German">German</SelectItem>
                                            <SelectItem key="Italian">Italian</SelectItem>
                                            <SelectItem key="Portuguese">Portuguese</SelectItem>
                                            <SelectItem key="Russian">Russian</SelectItem>
                                            <SelectItem key="Chinese">Chinese</SelectItem>
                                            <SelectItem key="Japanese">Japanese</SelectItem>
                                            <SelectItem key="Korean">Korean</SelectItem>
                                            <SelectItem key="Arabic">Arabic</SelectItem>
                                            <SelectItem key="Dutch">Dutch</SelectItem>
                                            <SelectItem key="Swedish">Swedish</SelectItem>
                                            <SelectItem key="Norwegian">Norwegian</SelectItem>
                                            <SelectItem key="Danish">Danish</SelectItem>
                                        </Select>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter className="flex justify-end gap-3">
                                <Button
                                    color="primary"
                                    variant="solid"
                                    onPress={onClose}
                                    className="bg-blue-600 text-white px-6"
                                >
                                    CANCEL
                                </Button>
                                <Button
                                    color="primary"
                                    variant="solid"
                                    onPress={handleSpecialInstructionFormSave}
                                    className="bg-blue-600 text-white px-6"
                                    isLoading={isUploading}
                                    isDisabled={!promptName.trim() || !promptText.trim()}
                                >
                                    SAVE
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    )
} 