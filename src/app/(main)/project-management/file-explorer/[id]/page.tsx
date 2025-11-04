'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, Checkbox, Progress, Chip, Select, SelectItem } from '@heroui/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faDownload, faWrench, faUser, faTrash, faBars } from '@fortawesome/free-solid-svg-icons'
import { Breadcrumbs, BreadcrumbItem } from "@heroui/react";
import { FilterIcon, SettingIcon, ProjectIcon, ProjectActiveIcon, AssetsIcon, AssetsActiveIcon, TeamIcon, TeamActiveIcon, AIActiveIcon, AIIcon, StatisticsIcon, StatisticsActiveIcon, SettingActiveIcon } from '@/app/components/Icon'

import AssetsView from '@/app/components/project-management/AssetsView'
import TeamsView from '@/app/components/project-management/TeamsView'
import AIModelsView from '@/app/components/project-management/AIModelsView'
import StatisticsView from '@/app/components/project-management/StatisticsView'
import SettingsView from '@/app/components/project-management/SettingsView'
import { useProject, Project, DocumentFile } from '@/contexts/ProjectContext'
import Link from 'next/link'


const navigationItems = [
    { name: 'file-explorer', active: true, href: '/project-management/file-explorer', icon: ProjectIcon, activeIcon: ProjectActiveIcon, alt: 'File Explorer', label: 'File Explorer' },
    { name: 'assets', active: false, href: '/project-management/assets', icon: AssetsIcon, activeIcon: AssetsActiveIcon, alt: 'Linguiset Assets', label: 'Assets' },
    { name: 'team', active: false, href: '/project-management/team', icon: TeamIcon, activeIcon: TeamActiveIcon, alt: 'My Team', label: 'My Team' },
    { name: 'ai', active: false, href: '/project-management/ai', icon: AIIcon, activeIcon: AIActiveIcon, alt: 'AI Engine', label: 'AI' },
    { name: 'statistics', active: false, href: '/project-management/statistics', icon: StatisticsIcon, activeIcon: StatisticsActiveIcon, alt: 'Volume Analysis', label: 'Statistics' },
    { name: 'settings', active: false, href: '/project-management/settings', icon: SettingIcon, activeIcon: SettingActiveIcon, alt: 'Project Settings', label: 'Settings' },
]

export default function ProjectManagementPage() {
    const router = useRouter()
    const { getProjectById, loading, error, downloadFile, downloadSelectedFiles } = useProject()
    
    const { id: projectId } = useParams<{ id: string }>()
    
    const [project, setProject] = useState<Project | undefined>(undefined)
    const [selectAll, setSelectAll] = useState(false)
    const [sourceLanguage, setSourceLanguage] = useState('english-thai')
    const [showMobileMenu, setShowMobileMenu] = useState(false) // Track mobile menu state
    const [currentView, setCurrentView] = useState('file-explorer') // Track current view
    const [downloading, setDownloading] = useState(false) // Track download state
    const [downloadError, setDownloadError] = useState<string | null>(null) // Track download errors
    const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null) // Track download success

    // Set initial view based on URL parameters
    // useEffect(() => {
    //     const viewParam = searchParams.get('view')
    //     if (viewParam && navigationItems.some(item => item.name === viewParam)) {
    //         setCurrentView(viewParam)
    //     }
    // }, [searchParams])

    const handleNavigation = (href: string, viewName: string) => {
        // Update current view instead of navigating
        setCurrentView(viewName)
        setShowMobileMenu(false) // Close mobile menu on navigation
    }

    const handleNewButtonClick = () => {
        router.push('/project-management/new-project')
    }

    const handleDownloadFile = async (filePath: string, filename: string) => {
        if (!projectId) return
        
        setDownloading(true)
        setDownloadError(null)
        setDownloadSuccess(null)
        try {
            await downloadFile(projectId, filePath, filename)
            setDownloadSuccess(`Successfully downloaded ${filename}`)
            // Clear success message after 3 seconds
            setTimeout(() => setDownloadSuccess(null), 3000)
        } catch (error) {
            console.error('Download failed:', error)
            setDownloadError(error instanceof Error ? error.message : 'Download failed')
        } finally {
            setDownloading(false)
        }
    }

    const handleDownloadSelected = async () => {
        if (!projectId || !project) return
        
        const selectedDocuments = project.files?.documents?.filter(doc => doc.selected) || []
        if (selectedDocuments.length === 0) {
            setDownloadError('Please select at least one file to download')
            return
        }

        setDownloading(true)
        setDownloadError(null)
        setDownloadSuccess(null)
        try {
            const filePaths = selectedDocuments.map(doc => doc.path)
            await downloadSelectedFiles(projectId, filePaths)
            setDownloadSuccess(`Successfully downloaded ${selectedDocuments.length} file(s)`)
            // Clear success message after 3 seconds
            setTimeout(() => setDownloadSuccess(null), 3000)
        } catch (error) {
            console.error('Bulk download failed:', error)
            setDownloadError(error instanceof Error ? error.message : 'Bulk download failed')
        } finally {
            setDownloading(false)
        }
    }

    const handleSelectAll = (checked: boolean) => {
        setSelectAll(checked)
        if (project) {
            setProject({
                ...project,
                files: {
                    ...project.files,
                    documents: project.files.documents.map(doc => ({ ...doc, selected: checked }))
                }
            })
        }
    }

    const handleProjectSelect = (documentId: string, checked: boolean) => {
        if (project) {
            setProject({
                ...project,
                files: {
                    ...project.files,
                    documents: project.files.documents.map(doc =>
                        doc.name === documentId ? { ...doc, selected: checked } : doc
                    )
                }
            })

            // Update select all checkbox
            const allSelected = project.files.documents.every(doc =>
                doc.name === documentId ? checked : doc.selected
            )
            setSelectAll(allSelected)
        }
        // Clear any download errors/success when user interacts with files
        if (downloadError) {
            setDownloadError(null)
        }
        if (downloadSuccess) {
            setDownloadSuccess(null)
        }
    }

    const handleRowClick = (document: DocumentFile) => {
        if (document.path) {
            window.open(`https://cat.prolocalize.com/${document.path}`, '_blank')
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'New':
                return 'primary'
            case 'In Progress':
                return 'primary'
            case 'Finished':
                return 'primary'
            case 'Pending':
                return 'primary'
            default:
                return 'default'
        }
    }

    const getStatusVariant = (status: string): "flat" | "solid" | "bordered" | "light" | "faded" | "shadow" | "dot" => {
        switch (status) {
            case 'New':
                return 'flat'
            case 'In Progress':
                return 'flat'
            case 'Complete':
                return 'flat'
            case 'Pending':
                return 'flat'
            default:
                return 'flat'
        }
    }

    const renderAssignees = (assignees: string) => {
        if(!assignees) return <></>

        return (
            <div className="flex items-center gap-2">
                <span className="text-sm text-gray-700 hidden sm:inline">
                    {assignees}
                </span>
            </div>
        )
    }

    // Render functions for different views
    const renderProjectsView = () => {
        if (loading) {
            return (
                <div className="px-3 sm:px-6 sm:py-6 flex justify-center items-center h-64">
                    <div className="text-gray-500">Loading project...</div>
                </div>
            )
        }

        if (error) {
            return (
                <div className="px-3 sm:px-6 sm:py-6 flex justify-center items-center h-64">
                    <div className="text-red-500">Error: {error}</div>
                </div>
            )
        }

        if (!project) {
            return (
                <div className="px-3 sm:px-6 sm:py-6 flex justify-center items-center h-64">
                    <div className="text-gray-500">Project not found</div>
                </div>
            )
        }

        const documents = project.files?.documents || []

        return (
            <div className="px-3 sm:px-6 sm:py-6">
                {/* Error Display */}
                {downloadError && (
                    <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                        {downloadError}
                    </div>
                )}

                {/* Success Display */}
                {downloadSuccess && (
                    <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
                        {downloadSuccess}
                    </div>
                )}

                {/* Desktop Action Buttons */}
                <div className="hidden sm:flex items-center justify-end mb-6">

                    <div className='flex items-center gap-3'>
                        <Select
                            selectedKeys={[sourceLanguage]}
                            onSelectionChange={(keys) => setSourceLanguage(Array.from(keys)[0] as string)}
                            className="w-40"
                            aria-label='Select Source Language'
                        >
                            <SelectItem key="english-thai">English - Thai</SelectItem>
                            <SelectItem key="thai-english">Thai - English</SelectItem>
                            <SelectItem key="german-thai">German - Thai</SelectItem>
                            <SelectItem key="french-thai">French - Thai</SelectItem>
                            <SelectItem key="spanish-thai">Spanish - Thai</SelectItem>
                        </Select>
                        <Button isIconOnly variant="light" size="sm">
                            <FilterIcon width={20} height={20} />
                        </Button>
                    </div>
                </div>

                {/* Projects Table */}
                <>

                    {/* Mobile Card View */}
                    <div className="block sm:hidden space-y-4">
                        {documents.map((document) => (
                        <div 
                            key={document.name} 
                            className="bg-white border border-gray-200 rounded-lg p-5 space-y-4 shadow-sm cursor-pointer hover:bg-gray-50 transition-colors"
                            onClick={() => handleRowClick(document)}
                        >
                            <div className="flex items-center justify-between">
                                <Checkbox
                                    isSelected={document.selected || false}
                                    onValueChange={(checked) => handleProjectSelect(document.name, checked)}
                                    onClick={(e) => e.stopPropagation()}
                                    aria-label={`Select ${document.name}`}
                                />
                                <Chip
                                    color={getStatusColor(document.status)}
                                    variant={getStatusVariant(document.status)}
                                    size="sm"
                                >
                                    {document.status}
                                </Chip>
                            </div>

                            <div>
                                <h3 className="font-medium text-gray-900 mb-1">{document.name}</h3>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Progress:</span>
                                    <Progress
                                        value={document.progress}
                                        color="primary"
                                        className="w-20"
                                        size='sm'
                                        showValueLabel={false}
                                        aria-label='Progress'
                                    />
                                </div>



                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Last Modified:</span>
                                    <span className="text-sm text-gray-700">{document.updated_at || 'N/A'}</span>
                                </div>
                            </div>

                            <div className="pt-2 border-t border-gray-100">
                                <div className="flex items-center justify-between">
                                    <div className="flex-1">
                                        <span className="text-sm text-gray-600 block mb-1">Assignees:</span>
                                        {renderAssignees(document.assignee)}
                                    </div>
                                    <div onClick={(e) => e.stopPropagation()}>
                                        <Button
                                            isIconOnly
                                            size="sm"
                                            variant="light"
                                            color="primary"
                                            onPress={() => handleDownloadFile(document.path, document.name)}
                                            isLoading={downloading}
                                        >
                                            <FontAwesomeIcon icon={faDownload} />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Desktop Table View */}
                <div className="hidden sm:block bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <Table aria-label="Project lists table">
                        <TableHeader>
                            <TableColumn>
                                <Checkbox
                                    isSelected={selectAll}
                                    onValueChange={handleSelectAll}
                                    aria-label="Select all projects"
                                />
                            </TableColumn>
                            <TableColumn>File</TableColumn>
                            <TableColumn>Progress</TableColumn>
                            <TableColumn>Status</TableColumn>
                            <TableColumn>Assignee</TableColumn>
                            <TableColumn>Last Modified</TableColumn>
                        </TableHeader>
                        <TableBody>
                            {documents.map((document) => (
                                <TableRow 
                                    key={document.name}
                                    className="cursor-pointer hover:bg-gray-50 transition-colors"
                                    onClick={() => handleRowClick(document)}
                                >
                                    <TableCell>
                                        <Checkbox
                                            isSelected={document.selected || false}
                                            onValueChange={(checked) => handleProjectSelect(document.name, checked)}
                                            onClick={(e) => e.stopPropagation()}
                                            aria-label={`Select ${document.name}`}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm text-text-lg font-bold">
                                                {document.name}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Progress
                                            value={document.progress}
                                            color="primary"
                                            className="w-24"
                                            size='sm'
                                            showValueLabel={false}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            color={getStatusColor(document.status)}
                                            variant={getStatusVariant(document.status)}
                                            size="sm"
                                        >
                                            {document.status}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        {renderAssignees(document.assignee)}
                                    </TableCell>
                                    <TableCell>
                                        <span className="text-sm text-gray-700">
                                            {document.updated_at || 'N/A'}
                                        </span>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

            </>
        </div>
        )
    }

    const renderCurrentView = () => {
        switch (currentView) {
            case 'file-explorer':
                return renderProjectsView(); // Default view
            case 'assets':
                return <AssetsView project={project} />
            case 'team':
                return <TeamsView />
            case 'ai':
                return <AIModelsView />
            case 'statistics':
                return <StatisticsView />
            case 'settings':
                return <SettingsView />
            default:
                return renderProjectsView()
        }
    }

    useEffect(() => {
        if (projectId) {
            const fetchedProject = getProjectById(projectId)
            setProject(fetchedProject)
        }
    }, [projectId, getProjectById])
    

    return (

        <div className="w-full flex-col md:flex mx-auto bg-white min-h-screen">
            {/* Mobile Menu Button */}
            <div className="block sm:hidden bg-white p-4">
                <div className="flex items-center">
                    <Button
                        isIconOnly
                        variant="light"
                        size="lg"
                        onPress={() => setShowMobileMenu(!showMobileMenu)}
                        className="mr-3 p-2"
                    >
                        <FontAwesomeIcon icon={faBars} className="text-lg" />
                    </Button>
                    <span className="text-lg font-semibold text-gray-900">Project Management</span>
                </div>
            </div>

            {/* Top Navigation Bar */}
            <div className={`bg-white ${showMobileMenu ? 'block' : 'hidden'} sm:block`}>
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-8 px-4 sm:px-6">
                    {navigationItems.map((item, index) => {
                        const isActive = currentView === item.name
                        return (
                            <div
                                key={index}
                                onClick={() => {
                                    handleNavigation(item.href, item.name)
                                }}
                                className={`flex-col sm:flex-row items-center text-center justify-center cursor-pointer gap-2 py-2 text-sm font-medium rounded-md transition-colors ${isActive
                                    ? 'text-active-text '
                                    : 'text-text-grey-lg hover:text-text-lg hover:bg-gray-50'
                                    }`}
                            >
                                <div className="flex justify-center items-center w-full">
                                    {isActive ? <item.activeIcon width={28} height={28} /> : <item.icon width={28} height={28} />}
                                </div>
                                <span className="text-center text-msm sm:text-left">{item.label}</span>
                            </div>
                        )
                    })}
                </div>
            </div>
            {/* Mobile Action Buttons */}
            <div className="block sm:hidden mb-6">
                <div className="flex flex-col gap-3">
                    <Button
                        color="primary"
                        variant="solid"
                        className='w-full h-12 text-base'
                        radius="full"
                        startContent={<FontAwesomeIcon icon={faPlus} />}
                        onPress={handleNewButtonClick}
                    >
                        New
                    </Button>
                    <div className="grid grid-cols-2 gap-3">
                        <Button 
                            color="primary" 
                            variant="solid" 
                            className='w-full h-12 text-base' 
                            radius="full" 
                            startContent={<FontAwesomeIcon icon={faDownload} />}
                            onPress={handleDownloadSelected}
                            isLoading={downloading}
                            isDisabled={!project?.files?.documents?.some(doc => doc.selected)}
                        >
                            {downloading ? 'Downloading...' : 'Download'}
                        </Button>
                        <Button color="primary" variant="solid" className='w-full h-12 text-base' radius="full" startContent={<FontAwesomeIcon icon={faWrench} />}>
                            Tools
                        </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <Button color="primary" variant="solid" className='w-full h-12 text-base' radius="full" startContent={<FontAwesomeIcon icon={faUser} />}>
                            Assign
                        </Button>
                        <Button color="primary" variant="solid" className='w-full h-12 text-base' radius="full" startContent={<FontAwesomeIcon icon={faTrash} />}>
                            Delete
                        </Button>
                    </div>
                </div>
            </div>
            <div className="hidden sm:flex items-center justify-start mb-6">
                <div className="flex items-center gap-3">
                    <Button
                        color="primary"
                        variant="solid"
                        className='px-5'
                        radius="full"
                        startContent={<FontAwesomeIcon icon={faPlus} />}
                        onPress={handleNewButtonClick}
                    >
                        New
                    </Button>
                    <Button 
                        color="primary" 
                        variant="solid" 
                        className='px-5 h-9' 
                        radius="full" 
                        startContent={<FontAwesomeIcon icon={faDownload} />}
                        onPress={handleDownloadSelected}
                        isLoading={downloading}
                        isDisabled={!project?.files?.documents?.some(doc => doc.selected)}
                    >
                        {downloading ? 'Downloading...' : 'Download'}
                    </Button>
                    <Button color="primary" variant="solid" className='px-5 h-9' radius="full" startContent={<FontAwesomeIcon icon={faWrench} />}>
                        Tools
                    </Button>
                    <Button color="primary" variant="solid" className='px-5 h-9' radius="full" startContent={<FontAwesomeIcon icon={faUser} />}>
                        Assign
                    </Button>
                    <Button color="primary" variant="solid" className='px-5 h-9' radius="full" startContent={<FontAwesomeIcon icon={faTrash} />}>
                        Delete
                    </Button>
                </div>
            </div>
            <Breadcrumbs>
                <BreadcrumbItem>
                    <Link href="/project-management">
                        <span className="text-sm text-text-breadcrumb">Projects</span>
                    </Link>
                </BreadcrumbItem>
                <span className="text-sm text-text-breadcrumb">`&gt;`</span>
                <BreadcrumbItem>
                    <Link href="/project-management">
                        <span className="text-sm text-text-breadcrumb">{project?.projectName}</span>
                    </Link>
                </BreadcrumbItem>
            </Breadcrumbs>
            {/* Project Lists Section */}
            {renderCurrentView()}
        </div>
    )
}
