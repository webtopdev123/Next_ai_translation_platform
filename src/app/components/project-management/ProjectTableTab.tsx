'use client'

import React, { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import {
    Table,
    TableHeader,
    TableColumn,
    TableBody,
    TableRow,
    TableCell,
    Checkbox,
    Progress,
    Chip
} from '@heroui/react'

interface Project {
    projectId: string
    projectName: string
    progress: number
    status: string
    assignee: string
    price: number
    currency: string
    description: string
    startDate: string
    dueDate: string
    domain: string
    sourceLanguage: string
    targetLanguages: string[]
    selected: boolean
}

type SortField = 'projectName' | 'progress' | 'status' | 'assignee' | 'price' | 'description' | 'dueDate' | 'domain'
type SortDirection = 'asc' | 'desc'

interface ProjectTableTabProps {
    projects: Project[]
    statusFilter: string | string[]
    selectAll: boolean
    onSelectAll: (checked: boolean) => void
    onProjectSelect: (projectId: string, checked: boolean) => void
    getStatusColor: (status: string) => "default" | "primary" | "secondary" | "success" | "warning" | "danger" | undefined
    getStatusVariant: (status: string) => "flat" | "solid" | "bordered" | "light" | "faded" | "shadow" | "dot"
    renderAssignees: (assignee: string) => React.ReactNode
    renderCost: (price: number, currency: string) => React.ReactNode
    tableLabel: string
}

const ProjectTableTab: React.FC<ProjectTableTabProps> = (props) => {
    const router = useRouter()
    const {
        projects,
        statusFilter,
        selectAll,
        onSelectAll,
        onProjectSelect,
        getStatusColor,
        getStatusVariant,
        renderAssignees,
        renderCost,
        tableLabel
    } = props

    // Sorting state
    const [sortBy, setSortBy] = useState<SortField | null>(null)
    const [sortDirection, setSortDirection] = useState<SortDirection>('asc')

    // Filter projects based on status
    const filteredProjects = statusFilter === "" 
        ? projects 
        : Array.isArray(statusFilter)
            ? projects.filter(project => statusFilter.includes(project.status))
            : projects.filter(project => project.status === statusFilter)

    // Sorting functions
    const sortProjects = (projects: Project[], field: SortField, direction: SortDirection): Project[] => {
        return [...projects].sort((a, b) => {
            let aValue: string | number = a[field]
            let bValue: string | number = b[field]

            // Handle special cases
            if (field === 'dueDate') {
                aValue = new Date(aValue).getTime()
                bValue = new Date(bValue).getTime()
            } else if (field === 'price') {
                aValue = Number(aValue) || 0
                bValue = Number(bValue) || 0
            } else if (field === 'progress') {
                aValue = Number(aValue) || 0
                bValue = Number(bValue) || 0
            } else {
                // String comparison
                aValue = String(aValue || '').toLowerCase()
                bValue = String(bValue || '').toLowerCase()
            }

            if (aValue < bValue) return direction === 'asc' ? -1 : 1
            if (aValue > bValue) return direction === 'asc' ? 1 : -1
            return 0
        })
    }

    // Handle column header click
    const handleSort = (field: SortField) => {
        if (sortBy === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
        } else {
            setSortBy(field)
            setSortDirection('asc')
        }
    }

    // Get sort icon
    const getSortIcon = (field: SortField) => {
        if (sortBy !== field) return '↕️'
        return sortDirection === 'asc' ? '↑' : '↓'
    }

    // Apply sorting to filtered projects
    const sortedProjects = useMemo(() => {
        if (!sortBy) return filteredProjects
        return sortProjects(filteredProjects, sortBy, sortDirection)
    }, [filteredProjects, sortBy, sortDirection])

    const handleProjectClick = (projectId: string) => {
        router.push(`/project-management/file-explorer/${projectId}`)
    }

    return (
        <>
            {/* Mobile Card View */}
            <div className="block sm:hidden space-y-4">
                {sortedProjects.map((project) => (
                    <div 
                        key={project.projectId} 
                        className="bg-white border border-gray-200 rounded-lg p-5 space-y-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                        onClick={() => handleProjectClick(project.projectId)}
                    >
                        <div className="flex items-center justify-between">
                            <Checkbox
                                isSelected={project.selected}
                                onValueChange={(checked) => onProjectSelect(project.projectId, checked)}
                                aria-label={`Select ${project.projectName}`}
                                onClick={(e) => e.stopPropagation()}
                            />
                            <Chip
                                color={getStatusColor(project.status)}
                                variant={getStatusVariant(project.status)}
                                size="sm"
                            >
                                {project.status}
                            </Chip>
                        </div>

                        <div>
                            <h3 className="font-medium text-gray-900 mb-1">{project.projectName}</h3>
                            <div className="text-sm text-gray-600 mb-2">{project.description || 'Content'}</div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Progress:</span>
                                <Progress
                                    value={project.progress}
                                    color="primary"
                                    className="w-20"
                                    size='sm'
                                    showValueLabel={false}
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Domain:</span>
                                <span className="text-sm text-gray-700">{project.domain}</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Due:</span>
                                <span className="text-sm text-gray-700">{project.dueDate}</span>
                            </div>
                        </div>

                        <div className="pt-2 border-t border-gray-100">
                            <div className="flex items-center justify-between">
                                <div className="flex-1">
                                    <span className="text-sm text-gray-600 block mb-1">Assignees:</span>
                                    {renderAssignees(project.assignee)}
                                </div>
                                <div className="text-right">
                                    <span className="text-sm text-gray-600 block mb-1">Total:</span>
                                    {renderCost(project.price, project.currency)}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden sm:block bg-white border border-gray-200 rounded-lg overflow-hidden">
                <Table aria-label={tableLabel}>
                    <TableHeader>
                        <TableColumn>
                            <Checkbox
                                isSelected={selectAll}
                                onValueChange={onSelectAll}
                                aria-label={`Select all ${tableLabel.toLowerCase()} projects`}
                            />
                        </TableColumn>
                        <TableColumn>
                            <button
                                onClick={() => handleSort('projectName')}
                                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                            >
                                Name {getSortIcon('projectName')}
                            </button>
                        </TableColumn>
                        <TableColumn>
                            <button
                                onClick={() => handleSort('progress')}
                                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                            >
                                Progress {getSortIcon('progress')}
                            </button>
                        </TableColumn>
                        <TableColumn>
                            <button
                                onClick={() => handleSort('status')}
                                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                            >
                                Status {getSortIcon('status')}
                            </button>
                        </TableColumn>
                        <TableColumn>
                            <button
                                onClick={() => handleSort('assignee')}
                                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                            >
                                Assignee {getSortIcon('assignee')}
                            </button>
                        </TableColumn>
                        <TableColumn>
                            <button
                                onClick={() => handleSort('price')}
                                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                            >
                                Total {getSortIcon('price')}
                            </button>
                        </TableColumn>
                        <TableColumn>
                            <button
                                onClick={() => handleSort('description')}
                                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                            >
                                Description {getSortIcon('description')}
                            </button>
                        </TableColumn>
                        <TableColumn>
                            <button
                                onClick={() => handleSort('dueDate')}
                                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                            >
                                Due {getSortIcon('dueDate')}
                            </button>
                        </TableColumn>
                        <TableColumn>
                            <button
                                onClick={() => handleSort('domain')}
                                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                            >
                                Domain {getSortIcon('domain')}
                            </button>
                        </TableColumn>
                    </TableHeader>
                    <TableBody>
                        {sortedProjects.map((project) => (
                            <TableRow 
                                key={project.projectId}
                                className="cursor-pointer hover:bg-gray-50 transition-colors"
                                onClick={() => handleProjectClick(project.projectId)}
                            >
                                <TableCell>
                                    <Checkbox
                                        isSelected={project.selected}
                                        onValueChange={(checked) => onProjectSelect(project.projectId, checked)}
                                        aria-label={`Select ${project.projectName}`}
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-text-lg font-bold">
                                            {project.projectName}
                                        </span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Progress
                                        value={project.progress}
                                        color="primary"
                                        className="w-24"
                                        size='sm'
                                        showValueLabel={false}
                                    />
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        color={getStatusColor(project.status)}
                                        variant={getStatusVariant(project.status)}
                                        size="sm"
                                    >
                                        {project.status}
                                    </Chip>
                                </TableCell>
                                <TableCell>
                                    {renderAssignees(project.assignee)}
                                </TableCell>
                                <TableCell>
                                    {renderCost(project.price, project.currency)}
                                </TableCell>
                                <TableCell>
                                    <span className="text-sm text-gray-700">
                                        {project.description || ''}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <span className="text-sm text-gray-700">
                                        {project.dueDate}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <span className="text-sm text-gray-700">
                                        {project.domain}
                                    </span>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </>
    )
}

export default ProjectTableTab 