'use client'

import React from 'react'
import { Button } from '@heroui/react'
import { useRouter } from 'next/navigation'
import NewProject from '@/app/components/project-management/NewProject'

export default function NewProjectPage() {
    const router = useRouter()

    const handleBack = () => {
        // Navigate back to the project management page
        router.push('/project-management')
    }

    return (
        <div className="w-full flex-col md:flex mx-auto bg-white min-h-screen">
            {/* Header with Back Button */}
         
            <div className="bg-white">
                <div className="flex items-center gap-4">
                    <Button
                        color="primary"
                        variant="solid"
                        onPress={handleBack}
                        className="px-5 text-white h-9"
                        radius="full"
                    >
                        <span className="text-sm font-normal text-white">Back</span>
                    </Button>

                </div>
            </div>

            {/* NewProject Component */}
            <div className="px-4 sm:px-6">
                <NewProject />
            </div>
        </div>
    )
} 