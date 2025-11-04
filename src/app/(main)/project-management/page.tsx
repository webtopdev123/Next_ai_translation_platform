'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Link, Tabs, Tab, Spinner } from '@heroui/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faBars } from '@fortawesome/free-solid-svg-icons'
import { FilterIcon, SettingIcon, ProjectIcon, ProjectActiveIcon, AssetsIcon, AssetsActiveIcon, TeamIcon, TeamActiveIcon, AIActiveIcon, AIIcon, StatisticsIcon, StatisticsActiveIcon, SettingActiveIcon } from '@/app/components/Icon'
import ProjectTableTab from '@/app/components/project-management/ProjectTableTab'
import { useProject } from '@/contexts/ProjectContext'



const navigationItems = [
    { name: 'Projects', active: true, href: '/project-management', icon: ProjectIcon, activeIcon: ProjectActiveIcon, alt: 'Projects List', label: 'Projects' },
    { name: 'Assets', active: false, href: '/project-management/assets', icon: AssetsIcon, activeIcon: AssetsActiveIcon, alt: 'Linguiset Assets', label: 'Assets' },
    { name: 'My Team', active: false, href: '/project-management/team', icon: TeamIcon, activeIcon: TeamActiveIcon, alt: 'My Team', label: 'My Team' },
    { name: 'AI', active: false, href: '/project-management/ai', icon: AIIcon, activeIcon: AIActiveIcon, alt: 'AI Engine', label: 'AI' },
    { name: 'Statistics', active: false, href: '/project-management/statistics', icon: StatisticsIcon, activeIcon: StatisticsActiveIcon, alt: 'Volume Analysis', label: 'Statistics' },
    { name: 'Settings', active: false, href: '/project-management/settings', icon: SettingIcon, activeIcon: SettingActiveIcon, alt: 'Project Settings', label: 'Settings' },
]

export default function ProjectManagementPage() {
    const router = useRouter()
    const {
        projects,
        loading,
        error,
        selectedProjects,
        selectProject,
        selectAllProjects,
        getProjectsByStatus,
        refreshProjects
    } = useProject()
    const [selectAll, setSelectAll] = useState(false)
    const [showMobileMenu, setShowMobileMenu] = useState(false) // Track mobile menu state

    const handleNavigation = (href: string) => {
        router.push(href)
    }

    const handleNewButtonClick = () => {
        router.push('/project-management/new-project')
    }

    const handleSelectAll = (checked: boolean) => {
        setSelectAll(checked)
        selectAllProjects(checked)
    }

    const handleProjectSelect = (projectId: string, checked: boolean) => {
        selectProject(projectId, checked)

        // Update select all checkbox
        const allSelected = projects.every(project =>
            project.projectId === projectId ? checked : selectedProjects.includes(project.projectId)
        )
        setSelectAll(allSelected)
    }

    // Update selectAll state when selectedProjects changes
    useEffect(() => {
        setSelectAll(selectedProjects.length === projects.length && projects.length > 0)
    }, [selectedProjects, projects])

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'New':
                return 'default'
            case 'In Progress':
                return 'primary'
            case 'Finished':
                return 'success'
            case 'On hold':
                return 'warning'
            case 'Invoiced':
                return 'success'
            case 'Cancelled':
                return 'danger'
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
            case 'Finished':
                return 'flat'
            case 'On hold':
                return 'flat'
            case 'Invoiced':
                return 'flat'
            case 'Cancelled':
                return 'flat'
            default:
                return 'flat'
        }
    }

    const renderAssignees = (assignee: string) => {

        if (assignee) {
            return (
                <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-700 hidden sm:inline">
                        {assignee}
                    </span>
                </div>
            )
        } else {
            return (
                <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-700 hidden sm:inline">No assignees</span>
                </div>
            )
        }

    }

    const renderCost = (price: number, currency: string) => {
        if (price) {

            return (
                <div className="space-y-1">
                    <div className="text-sm font-medium text-gray-900">{currency} {price} </div>
                    {price === 2000 && (
                        <Link size="sm" className="underline text-xs text-text-link" href="/project-management/billings">
                            Pay
                        </Link>
                    )}
                    {price === 150 && (
                        <div className="flex flex-col sm:flex-row gap-1">
                            <Link size="sm" className="underline text-xs text-text-link" href="/project-management/billings">
                                Accept
                            </Link>
                            <Link size="sm" className="underline text-xs text-text-link" href="/project-management/billings">
                                Reject
                            </Link>
                        </div>
                    )}
                </div>
            )
        }


        else {
            return (
                <div className="flex flex-col">
                    <span className="text-sm text-text-lg">Content</span>
                    <span className="text-xs text-gray">No cost</span>
                </div>
            )
        }
    }

    // Render functions for different views
    const renderProjectsView = () => {
        // Show loading state
        if (loading) {
            return (
                <div className="px-3 sm:px-6 sm:py-6 flex items-center justify-center min-h-[400px]">
                    <div className="flex flex-col items-center gap-4">
                        <Spinner size="lg" />
                        <p className="text-gray-600">Loading projects...</p>
                    </div>
                </div>
            )
        }

        // Show error state
        if (error) {
            return (
                <div className="px-3 sm:px-6 sm:py-6 flex items-center justify-center min-h-[400px]">
                    <div className="flex flex-col items-center gap-4 text-center">
                        <p className="text-red-600 font-medium">Error loading projects</p>
                        <p className="text-gray-600 text-sm">{error}</p>
                        <Button
                            color="primary"
                            variant="flat"
                            onPress={refreshProjects}
                        >
                            Try Again
                        </Button>
                    </div>
                </div>
            )
        }

        return (
            <div className="px-3 sm:px-6 sm:py-6">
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

                    </div>
                </div>

                {/* Desktop Action Buttons */}
                <div className="hidden sm:flex items-center justify-between mb-6">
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

                    </div>
                    <Button isIconOnly variant="light" size="sm">
                        <FilterIcon width={20} height={20} />
                    </Button>
                </div>

                {/* Projects Table */}
                <>
                    <Tabs aria-label='Options' classNames={{
                        tabList: "w-full relative rounded-none p-0 px-2 border-divider",
                        cursor: "w-full bg-active-text",
                        tab: "max-w-fit px-10 h-8 w-24",
                        tabContent: "group-data-[selected=true]:text-active-text text-sm font-medium leading-[22px]",
                    }} variant="underlined" className='border-divider'>
                        <Tab
                            className=''
                            key='all'
                            title={
                                <div className="flex items-center space-x-2">
                                    <span>All</span>
                                </div>
                            }
                        >
                            <ProjectTableTab
                                projects={projects.map(project => ({ ...project, selected: selectedProjects.includes(project.projectId) }))}
                                statusFilter=""
                                selectAll={selectAll}
                                onSelectAll={handleSelectAll}
                                onProjectSelect={handleProjectSelect}
                                getStatusColor={getStatusColor}
                                getStatusVariant={getStatusVariant}
                                renderAssignees={renderAssignees}
                                renderCost={renderCost}
                                tableLabel="All projects"
                            />
                        </Tab>
                        <Tab
                            key='in-progress'
                            title={
                                <div className="flex items-center space-x-2">
                                    <span>In Progress</span>
                                </div>
                            }
                        >
                            <ProjectTableTab
                                projects={getProjectsByStatus('In Progress').map(project => ({ ...project, selected: selectedProjects.includes(project.projectId) }))}
                                statusFilter="In Progress"
                                selectAll={selectAll}
                                onSelectAll={handleSelectAll}
                                onProjectSelect={handleProjectSelect}
                                getStatusColor={getStatusColor}
                                getStatusVariant={getStatusVariant}
                                renderAssignees={renderAssignees}
                                renderCost={renderCost}
                                tableLabel="In Progress projects"
                            />
                        </Tab>
                        <Tab
                            key='complete'
                            title={
                                <div className="flex items-center space-x-2">
                                    <span>Complete</span>
                                </div>
                            }
                        >
                            <ProjectTableTab
                                projects={getProjectsByStatus(['Finished', 'Invoiced']).map(project => ({ ...project, selected: selectedProjects.includes(project.projectId) }))}
                                statusFilter={['Finished', 'Invoiced']}
                                selectAll={selectAll}
                                onSelectAll={handleSelectAll}
                                onProjectSelect={handleProjectSelect}
                                getStatusColor={getStatusColor}
                                getStatusVariant={getStatusVariant}
                                renderAssignees={renderAssignees}
                                renderCost={renderCost}
                                tableLabel="Complete projects"
                            />
                        </Tab>
                    </Tabs>
                </>
            </div>
        )
    }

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
                        return (
                            <div
                                key={index}
                                onClick={() => {
                                    handleNavigation(item.href)
                                    setShowMobileMenu(false) // Close mobile menu on navigation
                                }}
                                className={`flex-col sm:flex-row items-center text-center justify-center cursor-pointer gap-2 py-2 text-sm font-medium rounded-md transition-colors ${index === 0
                                    ? 'text-active-text '
                                    : 'text-text-grey-lg hover:text-text-lg hover:bg-gray-50'
                                    }`}
                                title={item.alt}
                            >
                                <div className="flex justify-center items-center w-full">
                                    {item.active ? <item.activeIcon width={24} height={24} /> : <item.icon width={24} height={24} />}
                                </div>
                                <span className="text-center text-msm sm:text-left">{item.label}</span>
                            </div>
                        )
                    })}
                </div>
            </div>


            {renderProjectsView()}

        </div>
    )
}