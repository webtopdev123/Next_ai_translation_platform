'use client'

import React, { useState } from 'react'
import DownArrow from '@/public/icons/down-arrow.svg'
import RightArrow from '@/public/icons/right-arrow.svg'
import {
    Table,
    TableHeader,
    TableColumn,
    TableBody,
    TableRow,
    TableCell,
    Button,
    Select,
    SelectItem,
    Image
} from '@heroui/react'

interface StatisticsRow {
    id: string
    category: string
    addText: number
    segments: number
    words: number
    characters: number
    percents: number
    weighedWords?: number
}

const mockStatisticsData: StatisticsRow[] = [
    {
        id: '1',
        category: 'Context Match',
        addText: 0,
        segments: 0,
        words: 0,
        characters: 0,
        percents: 0.00
    },
    {
        id: '2',
        category: 'Repetitions',
        addText: 3,
        segments: 27,
        words: 170,
        characters: 0,
        percents: 7.32
    },
    {
        id: '3',
        category: '100%',
        addText: 0,
        segments: 0,
        words: 0,
        characters: 0,
        percents: 0.00
    },
    {
        id: '4',
        category: '95%-99%',
        addText: 0,
        segments: 461,
        words: 2586,
        characters: 0,
        percents: 92.68
    },
    {
        id: '5',
        category: '85%-94%',
        addText: 0,
        segments: 0,
        words: 0,
        characters: 0,
        percents: 0.00
    },
    {
        id: '6',
        category: '75%-84%',
        addText: 38,
        segments: 0,
        words: 0,
        characters: 0,
        percents: 0.00
    },
    {
        id: '7',
        category: '50%-74%',
        addText: 0,
        segments: 0,
        words: 0,
        characters: 0,
        percents: 0.00
    },
    {
        id: '8',
        category: 'New/AT',
        addText: 0,
        segments: 0,
        words: 0,
        characters: 0,
        percents: 0.00
    },
    {
        id: '9',
        category: 'Total',
        addText: 41,
        segments: 488,
        words: 2756,
        characters: 0,
        percents: 100.00
    }
]

export default function StatisticsView() {
    const [analysisDate, setAnalysisDate] = useState('07/22/2025 10:17 am')
    const [isExpanded, setIsExpanded] = useState(true)

    const handleDownload = () => {
        console.log('Downloading statistics data...')
        // Add your download logic here
    }

    const handleCollapseAll = () => {
        setIsExpanded(false)
    }

    const handleExpandAll = () => {
        setIsExpanded(true)
    }

    const formatNumber = (num: number): string => {
        if (num === 0) return '0'
        return num.toString()
    }

    const formatPercent = (num: number): string => {
        if (num === 0) return '0.00'
        return num.toFixed(2)
    }

    return (
        <div className="py-6">
            {/* Header Section */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <span className="text-base text-text-lg">Analysis as of</span>
                        <Select
                            selectedKeys={[analysisDate]}
                            onSelectionChange={(keys) => setAnalysisDate(Array.from(keys)[0] as string)}
                            size="sm"
                            classNames={{
                                mainWrapper: "bg-white w-48 text-sm text-text-lg cursor-point",
                                trigger: "bg-white w-48 text-sm text-text-lg cursor-pointer",
                                base: "bg-white w-48 text-sm text-text-lg cursor-pointer",
                            }}

                        >
                            <SelectItem key="07/22/2025 10:17 am">07/22/2025 10:17 am</SelectItem>
                            <SelectItem key="07/21/2025 10:17 am">07/21/2025 10:17 am</SelectItem>
                            <SelectItem key="07/20/2025 10:17 am">07/20/2025 10:17 am</SelectItem>
                        </Select>
                    </div>

                </div>

            </div>
            <div className="flex flex-col mx-auto gap-4 bg-bg-statistics rounded-lg p-4 w-5/6">
                <div className="flex items-center justify-between">
                    <Button
                        color="primary"
                        variant="solid"
                        size="sm"
                        className="px-4 rounded-full"
                        onPress={handleDownload}
                    >
                        Download
                    </Button>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleCollapseAll}
                            className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer"
                        >
                            Collapse All
                        </button>
                        <button
                            onClick={handleExpandAll}
                            className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer"
                        >
                            Expand All
                        </button>
                    </div>
                </div>



                {/* Total Statistics Section */}
                <div className="bg-white border border-gray-200 rounded-lg">
                    <div
                        className="flex items-center justify-start p-4 cursor-pointer hover:bg-gray-50"
                        onClick={() => setIsExpanded(!isExpanded)}
                    >
                        <Image
                            src={isExpanded ? DownArrow.src : RightArrow.src}
                            alt={isExpanded ? "down-arrow" : "right-arrow"}
                            width={isExpanded ? 10.44 : 6.15}
                            height={isExpanded ? 6.15 : 10.44}
                        />

                        <h2 className="text-sm font-normal text-text=lg ml-2">Total statistics</h2>

                    </div>

                    {isExpanded && (
                        <div className="border-t border-gray-200">
                            <div className="overflow-x-auto">
                                <Table aria-label="Total statistics table">
                                    <TableHeader>
                                        <TableColumn className="text-right font-semibold text-sm text-text-breadcrumb">Add text</TableColumn>
                                        <TableColumn className="text-right font-semibold text-sm text-text-breadcrumb">Segments</TableColumn>
                                        <TableColumn className="text-right font-semibold text-sm text-text-breadcrumb">Words</TableColumn>
                                        <TableColumn className="text-right font-semibold text-sm text-text-breadcrumb">Characters</TableColumn>
                                        <TableColumn className="text-right font-semibold text-sm text-text-breadcrumb">Percents</TableColumn>
                                        <TableColumn className="text-right font-semibold text-sm text-text-breadcrumb">Weighed Words</TableColumn>
                                    </TableHeader>
                                    <TableBody>
                                        {mockStatisticsData.map((row) => (
                                            <TableRow key={row.id} className={row.category === 'Total' ? 'bg-gray-50 font-semibold' : ''}>
                                                <TableCell>
                                                    <span className="text-sm text-text-lg">
                                                        {row.category}
                                                    </span>
                                                </TableCell>
                                                <TableCell>
                                                    <span className="text-sm text-text-lg">
                                                        {formatNumber(row.addText)}
                                                    </span>
                                                </TableCell>
                                                <TableCell>
                                                    <span className="text-sm text-text-lg">
                                                        {formatNumber(row.segments)}
                                                    </span>
                                                </TableCell>
                                                <TableCell>
                                                    <span className="text-sm text-text-lg">
                                                        {formatNumber(row.words)}
                                                    </span>
                                                </TableCell>
                                                <TableCell>
                                                    <span className="text-sm text-text-lg">
                                                        {formatNumber(row.characters)}
                                                    </span>
                                                </TableCell>
                                                <TableCell>
                                                    <span className="text-sm text-text-lg">
                                                        {formatPercent(row.percents)}
                                                    </span>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    )}
                </div>

                {/* Total Statistics Section */}
                <div className="bg-white border border-gray-200 rounded-lg">
                    <div
                        className="flex items-center justify-start p-4 cursor-pointer hover:bg-gray-50"
                        onClick={() => setIsExpanded(!isExpanded)}
                    >
                        <Image
                            src={isExpanded ? DownArrow.src : RightArrow.src}
                            alt={isExpanded ? "down-arrow" : "right-arrow"}
                            width={isExpanded ? 10.44 : 6.15}
                            height={isExpanded ? 6.15 : 10.44}
                        />

                        <h2 className="text-sm font-normal text-text=lg ml-2">Document 1.sdlxliff</h2>

                    </div>

                    {isExpanded && (
                        <div className="border-t border-gray-200">
                            <div className="overflow-x-auto">
                                <Table aria-label="Total statistics table">
                                    <TableHeader>
                                        <TableColumn className="text-right font-semibold text-sm text-text-breadcrumb">Add text</TableColumn>
                                        <TableColumn className="text-right font-semibold text-sm text-text-breadcrumb">Segments</TableColumn>
                                        <TableColumn className="text-right font-semibold text-sm text-text-breadcrumb">Words</TableColumn>
                                        <TableColumn className="text-right font-semibold text-sm text-text-breadcrumb">Characters</TableColumn>
                                        <TableColumn className="text-right font-semibold text-sm text-text-breadcrumb">Percents</TableColumn>
                                        <TableColumn className="text-right font-semibold text-sm text-text-breadcrumb">Weighed Words</TableColumn>
                                    </TableHeader>
                                    <TableBody>
                                        {mockStatisticsData.map((row) => (
                                            <TableRow key={row.id} className={row.category === 'Total' ? 'bg-gray-50 font-semibold' : ''}>
                                                <TableCell>
                                                    <span className="text-sm text-text-lg">
                                                        {row.category}
                                                    </span>
                                                </TableCell>
                                                <TableCell>
                                                    <span className="text-sm text-text-lg">
                                                        {formatNumber(row.addText)}
                                                    </span>
                                                </TableCell>
                                                <TableCell>
                                                    <span className="text-sm text-text-lg">
                                                        {formatNumber(row.segments)}
                                                    </span>
                                                </TableCell>
                                                <TableCell>
                                                    <span className="text-sm text-text-lg">
                                                        {formatNumber(row.words)}
                                                    </span>
                                                </TableCell>
                                                <TableCell>
                                                    <span className="text-sm text-text-lg">
                                                        {formatNumber(row.characters)}
                                                    </span>
                                                </TableCell>
                                                <TableCell>
                                                    <span className="text-sm text-text-lg">
                                                        {formatPercent(row.percents)}
                                                    </span>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
} 