import RouteGuard from '@/components/RouteGuard'
import React from 'react'

const Dashboard = () => {
    return (    <RouteGuard allowedRoles={['ROLE_ADMIN']}>

            <section className='min-h-[80vh]'>Dashboard Page</section>
                </RouteGuard>

    )
}

export default Dashboard