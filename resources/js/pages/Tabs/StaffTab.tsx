import { useState } from "react"
import {router} from '@inertiajs/react'

function Logistics(){
    return( 
        <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Logistics Management</h1>
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Inventory & Supply Chain</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <h3 className="font-semibold text-blue-800 mb-2">Current Inventory</h3>
                        <p className="text-2xl font-bold text-blue-600">1,247 items</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <h3 className="font-semibold text-green-800 mb-2">Pending Orders</h3>
                        <p className="text-2xl font-bold text-green-600">23 orders</p>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                        <h3 className="font-semibold text-orange-800 mb-2">Low Stock</h3>
                        <p className="text-2xl font-bold text-orange-600">8 items</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

function Delivery(){
    return( 
        <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Delivery Tracking</h1>
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Active Deliveries</h2>
                <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                        <div>
                            <p className="font-medium text-gray-900">Medical Supplies - Coastal Area</p>
                            <p className="text-sm text-gray-600">In transit • ETA: 2 hours</p>
                        </div>
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full">En Route</span>
                    </div>
                    <div className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                        <div>
                            <p className="font-medium text-gray-900">Food Packages - Mountain Region</p>
                            <p className="text-sm text-gray-600">At distribution center</p>
                        </div>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">Preparing</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

function IT(){
    return(
        <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">IT Support</h1>
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">System Status</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <h3 className="font-semibold text-green-800 mb-2">All Systems Operational</h3>
                        <p className="text-green-600">No issues reported</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <h3 className="font-semibold text-blue-800 mb-2">Active Tickets</h3>
                        <p className="text-2xl font-bold text-blue-600">5 tickets</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

function Request(){
    return(
        <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Request Management</h1>
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Pending Requests</h2>
                <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                        <div>
                            <p className="font-medium text-gray-900">Emergency Medical Kit Request</p>
                            <p className="text-sm text-gray-600">Coastal Relief Camp • High Priority</p>
                        </div>
                        <span className="px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full">Urgent</span>
                    </div>
                    <div className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                        <div>
                            <p className="font-medium text-gray-900">Food Supply Restock</p>
                            <p className="text-sm text-gray-600">Mountain Shelter • Medium Priority</p>
                        </div>
                        <span className="px-3 py-1 bg-orange-100 text-orange-800 text-sm rounded-full">Pending</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

function Home(){
    return(
        <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Staff Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Welcome Back!</h3>
                    <p className="text-gray-600">Monitor your tasks and activities from here.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Quick Stats</h3>
                    <p className="text-gray-600">View your performance metrics and reports.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Recent Activity</h3>
                    <p className="text-gray-600">Check your latest actions and updates.</p>
                </div>
            </div>
        </div>
    )
}

export default function StaffTab({role}: {role:string}){
    const [activeTab, setActiveTab] = useState<'request'| 'it'| 'delivery'| 'logistics'| 'home'>('home')

    // Role-based access control
    const getAvailableTabs = () => {
        const allTabs = [
            { key: 'home', label: 'Dashboard', available: true },
            { key: 'request', label: 'Requests', available: ['administrator', 'coordinator', 'manager'].includes(role) },
            { key: 'logistics', label: 'Logistics', available: ['administrator', 'logistics', 'manager'].includes(role) },
            { key: 'delivery', label: 'Delivery', available: ['administrator', 'delivery', 'coordinator'].includes(role) },
            { key: 'it', label: 'IT Support', available: ['administrator', 'it'].includes(role) }
        ];
        
        return allTabs.filter(tab => tab.available === true || tab.available);
    }

    const availableTabs = getAvailableTabs();

    return(
        <div className="min-h-screen bg-gray-50">
            {/* Header Navigation */}
            <nav className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center space-x-8">
                            <span className="text-2xl font-bold text-blue-600">Staff Portal</span>
                            
                            {/* Navigation Tabs */}
                            <div className="flex space-x-4">
                                {availableTabs.map((tab) => (
                                    <button
                                        key={tab.key}
                                        onClick={() => setActiveTab(tab.key as any)}
                                        className={`px-3 py-2 rounded-lg font-medium transition-colors duration-200 capitalize ${
                                            activeTab === tab.key
                                                ? 'bg-blue-100 text-blue-700'
                                                : 'text-gray-600 hover:text-gray-900'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                            <span className="text-gray-700 capitalize">Role: {role}</span>
                            <button  onClick={() => router.post('/logout')} className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900 transition-colors">
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Page Content */}
            <div>
                {activeTab === 'request' && <Request /> }
                {activeTab === 'logistics' && <Logistics />  }
                {activeTab === 'delivery' && <Delivery /> }
                {activeTab === 'it' && <IT />  }
                {activeTab === 'home' && <Home /> }
            </div>
        </div>
    )
}