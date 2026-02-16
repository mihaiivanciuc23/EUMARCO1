import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Inquiries - Dashboard | Eumarco',
}

export default function DashboardInquiriesPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Inquiries</h1>
                    <p className="text-sm text-gray-500">View and manage customer inquiries</p>
                </div>
            </div>

            <div className="bg-white p-12 rounded-2xl border border-gray-100 text-center">
                <p className="text-gray-500">No inquiries yet.</p>
            </div>
        </div>
    )
}
