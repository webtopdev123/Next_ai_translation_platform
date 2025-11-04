'use client'

import React, { useState } from 'react'
import { Button, Select, SelectItem, Chip, DatePicker } from '@heroui/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash } from '@fortawesome/free-solid-svg-icons'
import { getLocalTimeZone, today, DateValue } from '@internationalized/date'
import { FileDevIcon } from '@/app/components/Icon'
import { useProject } from '@/contexts/ProjectContext'

interface ProjectMetaData {
    project_name: string
    domain: string
    source_language: string
    target_languages: string[]
    start_date: string
    due_date: string
    price: number
    currency: string
    status: string
    progress: number
}

export default function NewProject() {
    const { createProject } = useProject()
    const [selectedDomain, setSelectedDomain] = useState('engineering')
    const [sourceLanguage, setSourceLanguage] = useState('english')
    const [targetLanguages, setTargetLanguages] = useState(['Thai', 'Chinese', 'Vietnamese'])
    const [documents, setDocuments] = useState<Array<{ name: string; language: string; file?: File }>>([])
    const [translationMemories, setTranslationMemories] = useState<Array<{ name: string; file?: File }>>([])
    const [glossaries, setGlossaries] = useState<Array<{ name: string; file?: File }>>([])
    const [referenceFiles, setReferenceFiles] = useState<Array<{ name: string; file?: File }>>([])
    const [startDate, setStartDate] = useState<DateValue>(today(getLocalTimeZone()))
    const [dueDate, setDueDate] = useState<DateValue>(today(getLocalTimeZone()))
    const [projectName, setProjectName] = useState('Test Project')
    const [isCreating, setIsCreating] = useState(false)

    const handleCreateProject = async () => {
        if (isCreating) return // Prevent multiple submissions

        setIsCreating(true)

        try {
            // Validate required fields
            if (!projectName.trim()) {
                alert('Please enter a project name')
                return
            }

            if (targetLanguages.length === 0) {
                alert('Please select at least one target language')
                return
            }

            // Validate dates
            if (startDate > dueDate) {
                alert('Start date cannot be after due date')
                return
            }

            // Create FormData for project creation
            const formData = new FormData();
            
            // Add meta data as JSON string
            const metaData: ProjectMetaData = {
                "project_name": projectName.trim(),
                "domain": selectedDomain,
                "source_language": sourceLanguage,
                "target_languages": targetLanguages,
                "start_date": startDate.toString(),
                "due_date": dueDate.toString(),
                "price": 0, // You might want to add a price input field
                "currency": 'THB',
                "status": 'New',
                "progress": 0
            };
            formData.append('meta', JSON.stringify(metaData));
            
            // Add files to FormData
            documents.forEach((doc) => {
                if (doc.file) {
                    formData.append('documents', doc.file);
                }
            });
            
            translationMemories.forEach((tm) => {
                if (tm.file) {
                    formData.append('translation_memories', tm.file);
                }
            });
            
            glossaries.forEach((glossary) => {
                if (glossary.file) {
                    formData.append('glossaries', glossary.file);
                }
            });
            
            referenceFiles.forEach((ref) => {
                if (ref.file) {
                    formData.append('reference_files', ref.file);
                }
            });
            

            // Call the API to create the project
            await createProject(formData)
            // Show success message (you might want to use a toast notification library)
            alert('Project created successfully!')

            // Reset form after successful creation
            resetForm()

        } catch (error) {
            console.error('Failed to create project:', error)

            // Show error message to user
            const errorMessage = error instanceof Error ? error.message : 'Failed to create project'
            alert(`Error: ${errorMessage}`)
        } finally {
            setIsCreating(false)
        }
    }

    const resetForm = () => {
        setProjectName('Test Project')
        setSelectedDomain('engineering')
        setSourceLanguage('english')
        setTargetLanguages(['Thai', 'Chinese', 'Vietnamese'])
        setDocuments([])
        setTranslationMemories([])
        setGlossaries([])
        setReferenceFiles([])
        setStartDate(today(getLocalTimeZone()))
        setDueDate(today(getLocalTimeZone()))
    }

    const handleStartDateChange = (value: DateValue | null) => {
        if (value) {
            setStartDate(value)
        }
    }

    const handleDueDateChange = (value: DateValue | null) => {
        if (value) {
            setDueDate(value)
        }
    }

    const removeTargetLanguage = (languageToRemove: string) => {
        setTargetLanguages(targetLanguages.filter(lang => lang !== languageToRemove))
    }

    const addTargetLanguage = (language: string) => {
        if (!targetLanguages.includes(language)) {
            setTargetLanguages([...targetLanguages, language])
        }
    }

    const addDocument = () => {
        // Trigger file input click
        const fileInput = document.getElementById('document-file-input') as HTMLInputElement
        if (fileInput) {
            fileInput.click()
        }
    }

    const handleDocumentFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files
        if (files && files.length > 0) {
            const validFiles: Array<{ name: string; language: string; file: File }> = []
            const invalidFiles: string[] = []
            
            Array.from(files).forEach(file => {
                if (validateDocumentFile(file)) {
                    validFiles.push({
                        name: file.name,
                        language: 'English', // Default language, can be made configurable
                        file: file
                    })
                } else {
                    invalidFiles.push(file.name)
                }
            })
            
            if (validFiles.length > 0) {
                setDocuments([...documents, ...validFiles])
            }
            
            if (invalidFiles.length > 0) {
                alert(`Invalid file type(s) for documents: ${invalidFiles.join(', ')}. Only .txt, .doc, .docx, .xliff, .mqxliff, .sdlxliff files are allowed.`)
            }
        }
        // Reset the input value so the same file can be selected again
        event.target.value = ''
    }

    const addTranslationMemory = () => {
        // Trigger file input click
        const fileInput = document.getElementById('tm-file-input') as HTMLInputElement
        if (fileInput) {
            fileInput.click()
        }
    }

    const addGlossary = () => {
        // Trigger file input click
        const fileInput = document.getElementById('glossary-file-input') as HTMLInputElement
        if (fileInput) {
            fileInput.click()
        }
    }

    const addReferenceFile = () => {
        // Trigger file input click
        const fileInput = document.getElementById('reference-file-input') as HTMLInputElement
        if (fileInput) {
            fileInput.click()
        }
    }




    const handleTMFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files
        if (files && files.length > 0) {
            const validFiles: Array<{ name: string; file: File }> = []
            const invalidFiles: string[] = []
            
            Array.from(files).forEach(file => {
                if (validateTranslationMemoryFile(file)) {
                    validFiles.push({
                        name: file.name,
                        file: file
                    })
                } else {
                    invalidFiles.push(file.name)
                }
            })
            
            if (validFiles.length > 0) {
                setTranslationMemories([...translationMemories, ...validFiles])
            }
            
            if (invalidFiles.length > 0) {
                alert(`Invalid file type(s) for translation memories: ${invalidFiles.join(', ')}. Only .tmx, .sdltm files are allowed.`)
            }
        }
        event.target.value = ''
    }

    const handleGlossaryFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files
        if (files && files.length > 0) {
            const validFiles: Array<{ name: string; file: File }> = []
            const invalidFiles: string[] = []
            
            Array.from(files).forEach(file => {
                if (validateGlossaryFile(file)) {
                    validFiles.push({
                        name: file.name,
                        file: file
                    })
                } else {
                    invalidFiles.push(file.name)
                }
            })
            
            if (validFiles.length > 0) {
                setGlossaries([...glossaries, ...validFiles])
            }
            
            if (invalidFiles.length > 0) {
                alert(`Invalid file type(s) for glossaries: ${invalidFiles.join(', ')}. Only .csv, .xlsx files are allowed.`)
            }
        }
        event.target.value = ''
    }

    const handleReferenceFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files
        if (files && files.length > 0) {
            const newReferences = Array.from(files).map(file => ({
                name: file.name,
                file: file
            }))
            setReferenceFiles([...referenceFiles, ...newReferences])
        }
        event.target.value = ''
    }


    // Delete functions for each file type
    const removeDocument = (index: number) => {
        setDocuments(documents.filter((_, i) => i !== index))
    }

    const removeTranslationMemory = (index: number) => {
        setTranslationMemories(translationMemories.filter((_, i) => i !== index))
    }

    const removeGlossary = (index: number) => {
        setGlossaries(glossaries.filter((_, i) => i !== index))
    }

    const removeReferenceFile = (index: number) => {
        setReferenceFiles(referenceFiles.filter((_, i) => i !== index))
    }


    // File type validation functions
    const validateDocumentFile = (file: File): boolean => {
        const allowedTypes = ['.txt', '.doc', '.docx', '.xliff', '.mqxliff', '.sdlxliff']
        const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()
        return allowedTypes.includes(fileExtension)
    }

    const validateTranslationMemoryFile = (file: File): boolean => {
        const allowedTypes = ['.tmx', '.sdltm']
        const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()
        return allowedTypes.includes(fileExtension)
    }

    const validateGlossaryFile = (file: File): boolean => {
        const allowedTypes = ['.csv', '.xlsx']
        const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()
        return allowedTypes.includes(fileExtension)
    }

    // Utility function to truncate long filenames
    const truncateFileName = (fileName: string, maxLength: number = 20) => {
        if (fileName.length <= maxLength) {
            return fileName
        }
        return fileName.substring(0, maxLength) + '...'
    }

    // Show simple form when no files uploaded

    return (
        <div className="py-6">
            <div className="w-full flex-col md:flex md:max-w-2xl mx-auto space-y-6">
                    {/* Project Details Section */}
                    <div>
                        <h1 className="text-[32px] leading-12 font-bold text-text-lg mb-5">Create a new project</h1>
                        <label className="block text-base font-bold text-black mb-2">
                            Project Name
                        </label>
                        <input
                            type="text"
                            placeholder="Enter project name"
                            value={projectName}
                            onChange={(e) => setProjectName(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-base font-bold text-black mb-2">
                            Domain
                        </label>
                        <Select
                            selectedKeys={[selectedDomain]}
                            onSelectionChange={(keys) => setSelectedDomain(Array.from(keys)[0] as string)}
                            className="w-full"
                            classNames={{
                                trigger: 'bg-white cursor-pointer',
                                base: 'bg-white cursor-pointer',
                                mainWrapper: 'bg-white cursor-pointer',
                            }}
                            variant="underlined"
                            aria-label="Select Domain"
                        >
                            <SelectItem key="engineering">Engineering</SelectItem>
                            <SelectItem key="it">IT</SelectItem>
                            <SelectItem key="economics">Economics</SelectItem>
                            <SelectItem key="finance">Finance</SelectItem>
                            <SelectItem key="game">Game</SelectItem>
                            <SelectItem key="technical">Technical</SelectItem>
                            <SelectItem key="blockchain">Blockchain</SelectItem>
                            <SelectItem key="entertainment">Entertainment</SelectItem>
                        </Select>
                    </div>

                    <div>
                        <div className="flex flex-row gap-12">
                            <div className="flex-1">
                                <div className="w-full">
                                    <label className="block text-base font-normal text-text-lg mb-2">
                                        Start Date
                                    </label>
                                    <DatePicker
                                        aria-label="Start Date"
                                        key="outside"
                                        labelPlacement={"outside"}
                                        minValue={today(getLocalTimeZone())}
                                        onChange={handleStartDateChange}
                                        className="w-full"
                                        variant="underlined"
                                        color="primary"
                                    />
                                </div>
                            </div>
                            <div className="flex-1">
                                <label className="block text-base font-normal text-text-lg mb-2">
                                    Due Date
                                </label>
                                <DatePicker
                                    aria-label="Due Date"
                                    key="outside"
                                    labelPlacement={"outside"}
                                    minValue={today(getLocalTimeZone())}
                                    onChange={handleDueDateChange}
                                    className="w-full"
                                    variant="underlined"
                                    color="primary"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Upload Files Section */}
                    <div className="space-y-6">
                        <h2 className="text-base font-normal text-text-lg">Upload files</h2>

                        {/* Documents */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-medium text-gray-700">Documents</h3>
                                <p
                                    className='text-text-link text-sm font-bold cursor-pointer'
                                    onClick={addDocument}
                                >
                                    ADD
                                </p>
                            </div>
                            {/* Hidden file input */}
                            <input
                                id="document-file-input"
                                type="file"
                                multiple
                                accept=".txt,.doc,.docx"
                                onChange={handleDocumentFileChange}
                                className="hidden"
                            />
                            <div className="flex flex-wrap items-center space-x-3 bg-bg-file-dev p-4 rounded-lg">
                                {documents.length === 0 ? (
                                    <div className="w-full text-center py-4">
                                        <span className="text-gray-400">No documents uploaded</span>
                                    </div>
                                ) : (
                                    documents.map((doc, index) => (
                                        <div key={index} className="flex items-center min-w-3xs justify-between p-0 pr-2 bg-gray-50 rounded-none">
                                            <div className='flex items-center gap-2'>
                                                <div className='w-[35px] h-[38px] bg-active-text rounded flex items-center justify-center'>
                                                    <FileDevIcon width={24} height={24} />
                                                </div>
                                                <div className='flex flex-col'>
                                                    <span className="font-bold text-text-limit text-sm" title={doc.name}>{truncateFileName(doc.name)}</span>
                                                    <span className="text-mxs text-text-limit">({doc.language})</span>
                                                    {doc.file && (
                                                        <span className="text-xs text-gray-500">
                                                            {(doc.file.size / 1024).toFixed(1)} KB
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <FontAwesomeIcon 
                                                icon={faTrash} 
                                                className="text-red-500 cursor-pointer hover:text-red-700" 
                                                onClick={() => removeDocument(index)}
                                            />
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Translation Memories */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-medium text-gray-700">Translation Memories</h3>
                                <p
                                    className='text-text-link text-sm font-bold cursor-pointer'
                                    onClick={addTranslationMemory}
                                >
                                    ADD
                                </p>
                            </div>
                            {/* Hidden file input */}
                            <input
                                id="tm-file-input"
                                type="file"
                                multiple
                                accept=".tmx,.sdltm"
                                onChange={handleTMFileChange}
                                className="hidden"
                            />
                            <div className="flex flex-wrap items-center space-x-3 bg-bg-file-dev p-4 rounded-lg">
                                {translationMemories.length === 0 ? (
                                    <div className="w-full text-center py-4">
                                        <span className="text-gray-400">No translation memories uploaded</span>
                                    </div>
                                ) : (
                                    translationMemories.map((tm, index) => (
                                        <div key={index} className="flex items-center min-w-3xs justify-between p-0 pr-2 bg-gray-50 rounded-lg">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-[35px] h-[38px] bg-bg-tm rounded flex items-center justify-center">
                                                    <span className="font-bold text-sm text-text-lg">TM</span>
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-xs text-text-limit" title={tm.name}>{truncateFileName(tm.name)}</span>
                                                    {tm.file && (
                                                        <span className="text-xs text-gray-500">
                                                            {(tm.file.size / 1024).toFixed(1)} KB
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <FontAwesomeIcon 
                                                icon={faTrash} 
                                                className="text-red-500 cursor-pointer hover:text-red-700" 
                                                onClick={() => removeTranslationMemory(index)}
                                            />
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Glossaries */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-medium text-gray-700">Glossaries</h3>
                                <p
                                    className='text-text-link text-sm font-bold cursor-pointer'
                                    onClick={addGlossary}
                                >
                                    ADD
                                </p>
                            </div>
                            {/* Hidden file input */}
                            <input
                                id="glossary-file-input"
                                type="file"
                                multiple
                                accept=".csv,.xlsx"
                                onChange={handleGlossaryFileChange}
                                className="hidden"
                            />
                            <div className="flex flex-wrap items-center space-x-3 bg-bg-file-dev p-4 rounded-lg">
                                {glossaries.length === 0 ? (
                                    <div className="h-16 bg-bg-file-dev rounded-lg flex items-center justify-center">
                                        <span className="text-gray-400">No glossaries uploaded</span>
                                    </div>
                                ) : (
                                    glossaries.map((glossary, index) => (
                                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                                                                    <div className="flex flex-col">
                                                <span className="font-medium" title={glossary.name}>{truncateFileName(glossary.name)}</span>
                                                {glossary.file && (
                                                    <span className="text-xs text-gray-500">
                                                        {(glossary.file.size / 1024).toFixed(1)} KB
                                                    </span>
                                                                                            )}
                                            </div>
                                            <FontAwesomeIcon 
                                                icon={faTrash} 
                                                className="text-red-500 cursor-pointer hover:text-red-700" 
                                                onClick={() => removeGlossary(index)}
                                            />
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Reference Files */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-medium text-gray-700">Reference files</h3>
                                <p
                                    className='text-text-link text-sm font-bold cursor-pointer'
                                    onClick={addReferenceFile}
                                >
                                    ADD
                                </p>
                            </div>
                            {/* Hidden file input */}
                            <input
                                id="reference-file-input"
                                type="file"
                                multiple
                                accept=".pdf,.doc,.docx,.txt,.rtf,.odt,.jpg,.jpeg,.png,.gif"
                                onChange={handleReferenceFileChange}
                                className="hidden"
                            />
                            <div className="flex flex-wrap items-center space-x-3 bg-bg-file-dev p-4 rounded-lg">
                                {referenceFiles.length === 0 ? (
                                    <div className="h-20 bg-bg-file-dev rounded-lg flex items-center justify-center">
                                        <span className="text-gray-400">No reference files uploaded</span>
                                    </div>
                                ) : (
                                    referenceFiles.map((ref, index) => (
                                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                                                                    <div className="flex flex-col">
                                                <span className="font-medium" title={ref.name}>{truncateFileName(ref.name)}</span>
                                                {ref.file && (
                                                    <span className="text-xs text-gray-500">
                                                        {(ref.file.size / 1024).toFixed(1)} KB
                                                    </span>
                                                                                            )}
                                            </div>
                                            <FontAwesomeIcon 
                                                icon={faTrash} 
                                                className="text-red-500 cursor-pointer hover:text-red-700" 
                                                onClick={() => removeReferenceFile(index)}
                                            />
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                    </div>

                    {/* Language Selection Section */}
                    <div>
                        <label className="block text-base font-bold text-black mb-2">
                            Source Language
                        </label>
                        <Select
                            selectedKeys={[sourceLanguage]}
                            onSelectionChange={(keys) => setSourceLanguage(Array.from(keys)[0] as string)}
                            className="w-full"
                            classNames={{
                                trigger: 'bg-white cursor-pointer',
                                base: 'bg-white cursor-pointer',
                                mainWrapper: 'bg-white cursor-pointer',
                            }}
                            variant="underlined"
                        >
                            <SelectItem key="english">English</SelectItem>
                            <SelectItem key="german">German</SelectItem>
                            <SelectItem key="french">French</SelectItem>
                            <SelectItem key="spanish">Spanish</SelectItem>
                        </Select>
                    </div>

                    <div>
                        <label className="block text-base font-bold text-black mb-2">
                            Target Language(s)
                        </label>
                        <div className="min-h-[42px] px-3 py-2 border border-gray-300 rounded-md focus-within:ring-2 focus-within:ring-blue-500">
                            <div className="flex flex-wrap gap-2 items-center">
                                {targetLanguages.map((language) => (
                                    <Chip
                                        key={language}
                                        variant="flat"
                                        onClose={() => removeTargetLanguage(language)}
                                        className="bg-gray-100 text-gray-700"
                                    >
                                        {language}
                                    </Chip>
                                ))}
                                <Select
                                    placeholder="Add language"
                                    onSelectionChange={(keys) => {
                                        const newLang = Array.from(keys)[0] as string
                                        if (newLang) addTargetLanguage(newLang)
                                    }}
                                    className="min-w-[120px]"
                                    classNames={{
                                        trigger: 'bg-white cursor-pointer',
                                        base: 'bg-white cursor-pointer',
                                        mainWrapper: 'bg-white cursor-pointer',
                                    }}
                                >
                                    <SelectItem key="japanese">Japanese</SelectItem>
                                    <SelectItem key="indonesian">Indonesian</SelectItem>
                                    <SelectItem key="malay">Malay</SelectItem>
                                </Select>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-3">
                        <Button
                            color="primary"
                            isLoading={isCreating}
                            isDisabled={isCreating}
                            onPress={handleCreateProject}
                        >
                            {isCreating ? 'Creating...' : 'Create Project'}
                        </Button>
                    </div>
                
            </div>
        </div>
    )



} 