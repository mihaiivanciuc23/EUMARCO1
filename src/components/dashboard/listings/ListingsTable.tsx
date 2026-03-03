import { useState, Fragment } from 'react'
import { DashboardListing, ListingStatus } from '@/types/dashboard'
import { Edit, Trash2, Eye, MoreHorizontal, Search, Filter, Check, ChevronDown, ChevronUp, Building2, Landmark, Users2, LineChart, PieChart, Briefcase, Shield, FileText } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'

interface ListingsTableProps {
    listings: DashboardListing[];
    onEdit: (listing: DashboardListing) => void;
    onDelete: (id: string) => void;
    onToggleVerification?: (id: string, currentStatus: boolean) => void;
    viewMode: 'my-listings' | 'all-listings';
}

export default function ListingsTable({ listings, onEdit, onDelete, onToggleVerification, viewMode }: ListingsTableProps) {
    const { language } = useLanguage()
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState<ListingStatus | 'all'>('all')
    const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set())

    const toggleRow = (id: string) => {
        const newExpanded = new Set(expandedRows)
        if (newExpanded.has(id)) {
            newExpanded.delete(id)
        } else {
            newExpanded.add(id)
        }
        setExpandedRows(newExpanded)
    }

    const filteredListings = listings.filter(listing => {
        const titleMatch = typeof listing.title === 'string'
            ? listing.title.toLowerCase().includes(searchTerm.toLowerCase())
            : JSON.stringify(listing.title).toLowerCase().includes(searchTerm.toLowerCase());

        const locationMatch = typeof listing.location === 'string'
            ? listing.location.toLowerCase().includes(searchTerm.toLowerCase())
            : JSON.stringify(listing.location).toLowerCase().includes(searchTerm.toLowerCase());

        const industryMatch = typeof listing.industry === 'string'
            ? listing.industry.toLowerCase().includes(searchTerm.toLowerCase())
            : JSON.stringify(listing.industry).toLowerCase().includes(searchTerm.toLowerCase());

        const matchesSearch = titleMatch || locationMatch || industryMatch;
        const matchesStatus = statusFilter === 'all' || listing.status === statusFilter;
        return matchesSearch && matchesStatus;
    })

    const getStatusColor = (status: ListingStatus) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-700';
            case 'pending': return 'bg-yellow-100 text-yellow-700';
            case 'sold': return 'bg-blue-100 text-blue-700';
            case 'inactive': return 'bg-gray-100 text-gray-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Filters Header */}
            <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50">
                <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search listings..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-900"
                    />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Filter size={18} className="text-gray-400" />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as ListingStatus | 'all')}
                        className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                    >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="pending">Pending</option>
                        <option value="sold">Sold</option>
                        <option value="inactive">Inactive</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                            {viewMode === 'all-listings' && <th className="px-6 py-4 w-10"></th>}
                            <th className="px-6 py-4">Listing</th>
                            <th className="px-6 py-4">User</th>
                            <th className="px-6 py-4">Price</th>
                            <th className="px-6 py-4">Stats</th>
                            <th className="px-6 py-4 text-center">Verified</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Created</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredListings.length > 0 ? (
                            filteredListings.map((listing) => {
                                const isExpanded = expandedRows.has(listing.id)
                                return (
                                    <Fragment key={listing.id}>
                                        <tr className={`hover:bg-gray-50/50 transition-colors group ${isExpanded ? 'bg-blue-50/30' : ''}`}>
                                            {viewMode === 'all-listings' && (
                                                <td className="px-6 py-4">
                                                    <button
                                                        onClick={() => toggleRow(listing.id)}
                                                        className="p-1 hover:bg-white rounded transition-colors text-gray-400 hover:text-blue-600"
                                                    >
                                                        {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                                    </button>
                                                </td>
                                            )}
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-lg bg-gray-100 bg-cover bg-center flex-shrink-0 border border-gray-200" style={{ backgroundImage: listing.image ? `url(${listing.image})` : 'none' }}>
                                                        {!listing.image && <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs">No Img</div>}
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <h4 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                                                                {typeof listing.title === 'string' ? listing.title : (listing.title as any)?.en || 'Untitled'}
                                                            </h4>
                                                            {listing.is_verified && (
                                                                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-blue-600 text-white" title="Verified">
                                                                    <Check size={10} strokeWidth={4} />
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="text-sm text-gray-500">
                                                            {typeof listing.location === 'string' ? listing.location : (listing.location as any)?.[language] || (listing.location as any)?.en} • {typeof listing.industry === 'string' ? listing.industry : (listing.industry as any)?.[language] || (listing.industry as any)?.en}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {listing.price?.startsWith('range') || listing.price === 'onRequest'
                                                        ? t(`priceRanges.${listing.price}`, language)
                                                        : listing.price || t('priceRanges.onRequest', language)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col">
                                                    <span className="font-medium text-gray-900 text-sm">
                                                        {listing.user?.full_name || 'Unknown'}
                                                    </span>
                                                    <span className="text-xs text-gray-500">
                                                        {listing.user?.email || '-'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-medium text-gray-900">
                                                {listing.price ? t(`priceRanges.${listing.price}`, language) : ''}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4 text-sm">
                                                    <div className="flex items-center gap-1 text-gray-900 font-medium" title="Views">
                                                        <Eye size={14} className="text-gray-500" /> {listing.views}
                                                    </div>
                                                    <div className="flex items-center gap-1 text-gray-900 font-medium" title="Inquiries">
                                                        <span className="font-bold">{listing.inquiries}</span> <span className="text-gray-500 font-normal">Inq.</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                {viewMode === 'all-listings' ? (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            onToggleVerification?.(listing.id, listing.is_verified);
                                                        }}
                                                        className={`mx-auto w-10 h-5 rounded-full transition-colors relative ${listing.is_verified ? 'bg-blue-600' : 'bg-gray-200'}`}
                                                    >
                                                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${listing.is_verified ? 'left-6' : 'left-1'}`} />
                                                    </button>
                                                ) : (
                                                    <div className="flex justify-center">
                                                        {listing.is_verified ? (
                                                            <span className="text-blue-600 flex items-center gap-1 text-xs font-bold">
                                                                <Check size={14} /> YES
                                                            </span>
                                                        ) : (
                                                            <span className="text-gray-400 text-xs font-medium italic">Pending</span>
                                                        )}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium border border-transparent ${getStatusColor(listing.status)}`}>
                                                    {listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {new Date(listing.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => toggleRow(listing.id)}
                                                        className={`p-2 rounded-lg transition-colors flex items-center gap-1 text-xs font-bold ${isExpanded ? 'bg-blue-600 text-white' : 'text-blue-600 hover:bg-blue-50'}`}
                                                        title="Details"
                                                    >
                                                        <MoreHorizontal size={16} />
                                                        DETAILS
                                                    </button>
                                                    <a
                                                        href={`/listings?id=${listing.id}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                                        title="View Public Page"
                                                    >
                                                        <Eye size={16} />
                                                    </a>
                                                    <button
                                                        onClick={() => onEdit(listing)}
                                                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                        title="Edit"
                                                    >
                                                        <Edit size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => onDelete(listing.id)}
                                                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                        title="Delete"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                        {isExpanded && (
                                            <tr className="bg-blue-50/20">
                                                <td colSpan={viewMode === 'all-listings' ? 8 : 7} className="px-6 sm:px-14 py-8 bg-gray-50/50">
                                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                                        {/* Left Column: Media & Description */}
                                                        <div className="lg:col-span-12 space-y-6">
                                                            <div className="flex flex-col md:flex-row gap-6">
                                                                <div className="w-full md:w-1/3 aspect-video rounded-xl bg-gray-200 bg-cover bg-center shadow-md border-4 border-white" style={{ backgroundImage: listing.image ? `url(${listing.image})` : 'none' }}>
                                                                    {!listing.image && <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>}
                                                                </div>
                                                                <div className="flex-1 space-y-3">
                                                                    <h5 className="text-xl font-bold text-gray-900">{typeof listing.title === 'string' ? listing.title : (listing.title as any)?.en}</h5>
                                                                    <p className="text-gray-600 text-sm leading-relaxed max-w-3xl whitespace-pre-wrap line-clamp-6 hover:line-clamp-none transition-all cursor-pointer" title="Click to expand description">
                                                                        {typeof listing.description === 'string' ? listing.description : (listing.description as any)?.en}
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            {/* Gallery */}
                                                            {listing.gallery_urls && listing.gallery_urls.length > 0 && (
                                                                <div className="space-y-3">
                                                                    <h6 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Gallery Assets</h6>
                                                                    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-200">
                                                                        {listing.gallery_urls.map((url, i) => (
                                                                            <img key={i} src={url} alt={`Gallery ${i}`} className="h-20 w-32 object-cover rounded-lg border-2 border-white shadow-sm flex-shrink-0" />
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>

                                                        {/* Bottom Grid: Data Points */}
                                                        <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 border-t border-gray-200">
                                                            {listing.category !== 'investors' && (
                                                                <div className="space-y-4">
                                                                    <h5 className="text-xs font-black text-blue-900 uppercase tracking-widest">Company Identification</h5>
                                                                    <div className="space-y-2">
                                                                        <AdminDataPoint icon={<Building2 size={14} />} label="Company" value={listing.company_name} />
                                                                        <AdminDataPoint icon={<Landmark size={14} />} label="CUI / Tax ID" value={listing.cui} />
                                                                    </div>
                                                                </div>
                                                            )}
                                                            <div className="space-y-4">
                                                                <h5 className="text-xs font-black text-blue-900 uppercase tracking-widest">Financial Overview</h5>
                                                                <div className="space-y-2">
                                                                    <AdminDataPoint icon={<LineChart size={14} />} label="Revenue" value={listing.revenue_annual ? (listing.revenue_annual.startsWith('range') ? t(`revenueRanges.${listing.revenue_annual}`, language) : `${listing.revenue_annual} €`) : ''} />
                                                                    <AdminDataPoint icon={<PieChart size={14} />} label="EBITDA" value={listing.ebitda ? (listing.ebitda.startsWith('range') ? t(`ebitdaRanges.${listing.ebitda}`, language) : `${listing.ebitda} €`) : ''} />
                                                                </div>
                                                            </div>
                                                            <div className="space-y-4">
                                                                <h5 className="text-xs font-black text-blue-900 uppercase tracking-widest">Operations</h5>
                                                                <div className="space-y-2">
                                                                    <AdminDataPoint icon={<Users2 size={14} />} label="Employees" value={listing.employees ? t(`employeeRanges.range${listing.employees.toString().replace('range', '')}`, language) : ''} />
                                                                    <AdminDataPoint icon={<Briefcase size={14} />} label="Years in Business" value={listing.years_in_business ? t(`yearsInBusinessRanges.range${listing.years_in_business.toString().replace('range', '')}`, language) : ''} />
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {/* Admin Only: Verification Documents — always visible when docs exist */}
                                                        {listing.verification_document_urls && listing.verification_document_urls.length > 0 && (
                                                            <div className="lg:col-span-12 pt-6 border-t-2 border-dashed border-red-200">
                                                                <h5 className="text-xs font-black text-red-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                                                                    <Shield size={14} /> Documente de Verificare — Admin Only
                                                                    <span className="ml-auto bg-red-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                                                                        {listing.verification_document_urls.length} {listing.verification_document_urls.length === 1 ? 'fișier' : 'fișiere'}
                                                                    </span>
                                                                </h5>
                                                                <div className="flex flex-wrap gap-4">
                                                                    {listing.verification_document_urls.map((url, i) => {
                                                                        const filename = url.split('/').pop()?.split('?')[0] || `Document ${i + 1}`
                                                                        const isPdf = url.toLowerCase().includes('.pdf')
                                                                        return (
                                                                            <a
                                                                                key={i}
                                                                                href={url}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                className="flex items-center gap-3 p-3 bg-white rounded-xl border border-red-200 hover:border-red-500 hover:shadow-md transition-all group"
                                                                            >
                                                                                <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors flex-shrink-0">
                                                                                    <FileText size={20} />
                                                                                </div>
                                                                                <div className="min-w-0">
                                                                                    <span className="text-sm font-bold text-gray-900 block truncate max-w-[180px]" title={filename}>
                                                                                        {filename.length > 28 ? filename.slice(0, 25) + '…' : filename}
                                                                                    </span>
                                                                                    <span className="text-[10px] text-red-500 uppercase font-black">
                                                                                        {isPdf ? 'PDF' : 'Imagine'} · Click pentru a deschide
                                                                                    </span>
                                                                                </div>
                                                                            </a>
                                                                        )
                                                                    })}
                                                                </div>
                                                                <p className="mt-3 text-[11px] text-gray-400 italic">
                                                                    Aceste documente sunt vizibile doar administratorilor și sunt folosite pentru verificarea anunțului.
                                                                </p>
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </Fragment>
                                )
                            })
                        ) : (
                            <tr>
                                <td colSpan={8} className="px-6 py-12 text-center text-gray-400">
                                    No listings found matching your criteria.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {filteredListings.length > 0 && (
                <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500 bg-gray-50/30">
                    <p>Showing {filteredListings.length} results</p>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled>Previous</button>
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled>Next</button>
                    </div>
                </div>
            )}
        </div>
    )
}

function AdminDataPoint({ icon, label, value }: { icon: any, label: string, value: any }) {
    return (
        <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-blue-100 shadow-sm">
            <div className="flex items-center gap-2">
                <div className="text-blue-500">{icon}</div>
                <span className="text-xs font-bold text-gray-500 uppercase">{label}</span>
            </div>
            <span className="text-sm font-bold text-navy-900">{value || <span className="text-gray-300 font-normal italic">not provided</span>}</span>
        </div>
    )
}
