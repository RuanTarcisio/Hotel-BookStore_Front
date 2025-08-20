import AuthenticatedPage from '@/components/AuthenticatedPage'
import React from 'react'

const Dashboard = () => {
    return (
        <AuthenticatedPage>
            <section className='min-h-[80vh]'>Dashboard Page</section>
        </AuthenticatedPage>
    )
}

export default Dashboard