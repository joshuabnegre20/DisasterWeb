import { useEffect, useState } from "react";
import { router, useForm } from '@inertiajs/react';

type News = {
    id:number;address:string;landmark:string;image:string;created_at:string;description:string;posted_by:string;department:string
}



export default function StaffTab({totalOfMedicalSupplies, totalOfTools, totalOfShelter,
    totalOfClothing,totalOfFood,totalOfOther,
    role , news, deliveries, totalInventory}: {totalOfMedicalSupplies: number,
        totalOfTools: number,
        totalOfShelter: number,
        totalOfClothing: number,
        totalOfFood: number,
        totalOfOther: number, totalInventory:number,role: string , news: News[], deliveries:Deliveries[]}) {
    const [activeTab, setActiveTab] = useState<'request' | 'it' | 'delivery' | 'logistics' | 'home' | 'news'>('home');

    // Set initial tab based on role when component mounts
    useEffect(() => {
        if (role === 'Logistics Manager' || role === 'logistics') {
            setActiveTab('logistics');
        } else if (role === 'IT Specialist' || role === 'it') {
            setActiveTab('it');
        } else if (role === 'Delivery Boy' || role === 'delivery') {
            setActiveTab('delivery');
        } else if (role === 'coordinator' || role === 'manager') {
            setActiveTab('request');
        } else {
            setActiveTab('home');
        }
    }, [role]);

    // Role-based access control
    const getAvailableTabs = () => {
        const allTabs = [
            { key: 'home', label: 'Dashboard', available: true },
            { key: 'logistics', label: 'Logistics', available: ['administrator', 'logistics', 'Logistics Manager'].includes(role) },
            { key: 'delivery', label: 'Delivery', available: ['administrator', 'delivery', 'Delivery Boy', 'coordinator'].includes(role) },
            { key: 'it', label: 'IT Support', available: ['administrator', 'it', 'IT Specialist'].includes(role) },
             { key: 'news', label: 'News', available: ['administrator', 'news', 'IT Specialist'].includes(role) }
        ];

        return allTabs.filter(tab => tab.available === true || tab.available);
    }

    const availableTabs = getAvailableTabs();

    // Function to manually set active tab
    const setActiveTabHandler = (tab: 'request' | 'it' | 'delivery' | 'logistics' | 'home') => {
        setActiveTab(tab);
    }

    // Check if user has access to a specific tab
    const hasAccess = (tabKey: string) => {
        return availableTabs.some(tab => tab.key === tabKey);
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header Navigation */}
            <nav className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center space-x-8">
                            <span className="text-2xl font-bold text-blue-600">Staff Portal</span>

                            {/* Main Navigation Tabs */}
                            <div className="flex space-x-4">
                                {availableTabs.map((tab) => (
                                    <button
                                        key={tab.key}
                                        onClick={() => setActiveTabHandler(tab.key as any)}
                                        className={`px-3 py-2 rounded-lg font-medium transition-colors duration-200 ${
                                            activeTab === tab.key
                                                ? 'bg-blue-100 text-blue-700'
                                                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            {/* Hidden Access Buttons for Unauthorized Pages */}
                            <div className="flex space-x-2 border-l border-gray-200 pl-4">
                                {/* Home Button - Always visible for quick access to reports */}
                               

                                {!hasAccess('it') && (
                                    <button
                                        onClick={() => setActiveTabHandler('it')}
                                        className="px-3 py-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors duration-200 flex items-center space-x-1"
                                        title="IT Support Access"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                        </svg>
                                        <span>IT</span>
                                    </button>
                                )}
                                {!hasAccess('delivery') && (
                                    <button
                                        onClick={() => setActiveTabHandler('delivery')}
                                        className="px-3 py-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors duration-200 flex items-center space-x-1"
                                        title="Delivery Access"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>Delivery</span>
                                    </button>
                                )}
                                {!hasAccess('logistics') && (
                                    <button
                                        onClick={() => setActiveTabHandler('logistics')}
                                        className="px-3 py-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors duration-200 flex items-center space-x-1"
                                        title="Logistics Access"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                        </svg>
                                        <span>Logistics</span>
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            <span className="text-gray-700 capitalize">
                                <span className="font-medium">Role:</span> {role}
                            </span>
                            <button
                                onClick={() => router.post('/logout')}
                                className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Page Content */}
            <div>
                {activeTab === 'logistics' && <Logistics totalOfMedicalSupplies ={totalOfMedicalSupplies}
            totalOfClothing={totalOfClothing} totalOfFood= {totalOfFood} totalOfOther={totalOfOther}
             totalOfTools={totalOfTools} totalOfShelter={totalOfShelter} totalInventory={totalInventory} deliveries={deliveries} role={role} setActiveTab={setActiveTabHandler} />}
                {activeTab === 'delivery' && <Delivery setActiveTab={setActiveTabHandler} deliveries ={deliveries} />}
                {activeTab === 'it' && <IT setActiveTab={setActiveTabHandler} role={role}  />}
                {activeTab === 'home' && <Home role= {role} news ={news} deliveries={deliveries} totalInventory={totalInventory} setActiveTab={setActiveTabHandler}/>}
                {activeTab === 'news' && <News setActiveTab={setActiveTabHandler} news ={news}/>}
            </div>
        </div>
    )
}

// Updated component functions with setActiveTab prop


function Logistics({
    totalOfMedicalSupplies, 
    totalOfTools, 
    totalOfShelter,
    totalOfClothing,
    totalOfFood,
    totalOfOther, 
    setActiveTab, 
    role, 
    deliveries, 
    totalInventory 
}: {
    totalOfMedicalSupplies: number;
    totalOfTools: number;
    totalOfShelter: number;
    totalOfClothing: number;
    totalOfFood: number;
    totalOfOther: number; 
    totalInventory: number;
    deliveries: Deliveries[]; 
    role: string; 
    setActiveTab: (tab: any) => void;
}) {
    const [filterStatus, setFilterStatus] = useState<string>('all');
    const [selectedDelivery, setSelectedDelivery] = useState<Deliveries | null>(null);
    const [showDetailsModal, setShowDetailsModal] = useState(false);

    // Create inventory from the provided props
    const inventory = [
        { id: 1, name: 'Medical Supplies', quantity: totalOfMedicalSupplies, status: 'Adequate', lowStockThreshold: 100 },
        { id: 2, name: 'Food Packages', quantity: totalOfFood, status: 'Low Stock', lowStockThreshold: 400 },
        { id: 3, name: 'Shelter Materials', quantity: totalOfShelter, status: 'Adequate', lowStockThreshold: 50 },
        { id: 4, name: 'Tools & Equipment', quantity: totalOfTools, status: 'Adequate', lowStockThreshold: 100 },
        { id: 5, name: 'Clothing', quantity: totalOfClothing, status: 'Adequate', lowStockThreshold: 100 },
        { id: 6, name: 'Other Supplies', quantity: totalOfOther, status: 'Adequate', lowStockThreshold: 100 }
    ].map(item => ({
        ...item,
        status: item.quantity >= item.lowStockThreshold ? 'Adequate' : 
               item.quantity >= item.lowStockThreshold * 0.5 ? 'Low Stock' : 'Critical'
    }));

    // Filter deliveries based on status
    const filteredDeliveries = deliveries.filter(delivery => 
        filterStatus === 'all' || delivery.status === filterStatus
    );

    // Status colors mapping
    const statusColors = {
        'ready_for_pickup': 'bg-blue-100 text-blue-800 border border-blue-200',
        'in_transit': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
        'delivered': 'bg-green-100 text-green-800 border border-green-200'
    };

    // Inventory status colors
    const inventoryStatusColors = {
        'Adequate': 'bg-green-100 text-green-800 border border-green-200',
        'Low Stock': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
        'Critical': 'bg-red-100 text-red-800 border border-red-200'
    };

    const handleViewDetails = (delivery: Deliveries) => {
        setSelectedDelivery(delivery);
        setShowDetailsModal(true);
    };

    const handlePrint = () => {
        if (!selectedDelivery) return;
        
        const printWindow = window.open('', '_blank');
        if (!printWindow) return;

        const printContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Delivery Details - ${selectedDelivery.type}</title>
                <style>
                    body { 
                        font-family: Arial, sans-serif; 
                        margin: 20px; 
                        color: #333;
                    }
                    .header { 
                        text-align: center; 
                        border-bottom: 2px solid #333; 
                        padding-bottom: 20px; 
                        margin-bottom: 30px;
                    }
                    .header h1 { 
                        color: #1f2937; 
                        margin: 0; 
                        font-size: 24px;
                    }
                    .header .subtitle { 
                        color: #6b7280; 
                        margin: 5px 0 0 0;
                    }
                    .section { 
                        margin-bottom: 25px; 
                    }
                    .section-title { 
                        font-size: 18px; 
                        font-weight: bold; 
                        color: #374151; 
                        border-bottom: 1px solid #e5e7eb; 
                        padding-bottom: 8px; 
                        margin-bottom: 15px;
                    }
                    .info-grid { 
                        display: grid; 
                        grid-template-columns: 1fr 1fr; 
                        gap: 15px; 
                    }
                    .info-item { 
                        margin-bottom: 10px; 
                    }
                    .info-label { 
                        font-weight: bold; 
                        color: #6b7280; 
                        display: block; 
                        font-size: 14px;
                    }
                    .info-value { 
                        color: #111827; 
                        font-size: 15px;
                    }
                    .status-badge { 
                        display: inline-block; 
                        padding: 4px 12px; 
                        border-radius: 20px; 
                        font-size: 12px; 
                        font-weight: bold; 
                        text-transform: capitalize;
                    }
                    .status-ready { background: #dbeafe; color: #1e40af; border: 1px solid #93c5fd; }
                    .status-transit { background: #fef3c7; color: #92400e; border: 1px solid #fcd34d; }
                    .status-delivered { background: #d1fae5; color: #065f46; border: 1px solid #6ee7b7; }
                    .footer { 
                        text-align: center; 
                        margin-top: 40px; 
                        padding-top: 20px; 
                        border-top: 1px solid #e5e7eb; 
                        color: #6b7280; 
                        font-size: 12px;
                    }
                    @media print {
                        body { margin: 0; }
                        .no-print { display: none; }
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>DELIVERY DETAILS</h1>
                    <p class="subtitle">Logistics Management System</p>
                    <p class="subtitle">Generated on: ${new Date().toLocaleDateString()}</p>
                </div>

                <div class="section">
                    <div class="section-title">Delivery Summary</div>
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 20px;">
                        <div>
                            <div style="font-size: 18px; font-weight: bold; text-transform: capitalize; color: #111827;">
                                ${selectedDelivery.type} Delivery
                            </div>
                            <div style="color: #6b7280; margin-top: 5px;">${selectedDelivery.description}</div>
                        </div>
                        <div class="status-badge ${
                            selectedDelivery.status === 'ready_for_pickup' ? 'status-ready' :
                            selectedDelivery.status === 'in_transit' ? 'status-transit' : 'status-delivered'
                        }">
                            ${selectedDelivery.status.replace(/_/g, ' ').toUpperCase()}
                        </div>
                    </div>
                </div>

                <div class="info-grid">
                    <div class="section">
                        <div class="section-title">Delivery Information</div>
                        <div class="info-item">
                            <span class="info-label">Quantity</span>
                            <span class="info-value">${selectedDelivery.quantity} units</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Recipient</span>
                            <span class="info-value">${selectedDelivery.for}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Landmark</span>
                            <span class="info-value">${selectedDelivery.landmark}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Created Date</span>
                            <span class="info-value">${new Date(selectedDelivery.created_at).toLocaleDateString()}</span>
                        </div>
                    </div>

                    <div class="section">
                        <div class="section-title">Route Information</div>
                        <div class="info-item">
                            <span class="info-label">From</span>
                            <span class="info-value">${selectedDelivery.from}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">To Department</span>
                            <span class="info-value">${selectedDelivery.to_department}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Contact Information</span>
                            <span class="info-value">${selectedDelivery.contact_info}</span>
                        </div>
                    </div>
                </div>

                <div class="footer">
                    <p>This is an automated delivery report from Logistics Management System</p>
                    <p>For inquiries, contact: ${selectedDelivery.contact_info}</p>
                </div>

                <div class="no-print" style="text-align: center; margin-top: 30px;">
                    <button onclick="window.print()" style="padding: 10px 20px; background: #2563eb; color: white; border: none; border-radius: 5px; cursor: pointer;">
                        Print Document
                    </button>
                    <button onclick="window.close()" style="padding: 10px 20px; background: #6b7280; color: white; border: none; border-radius: 5px; cursor: pointer; margin-left: 10px;">
                        Close Window
                    </button>
                </div>
            </body>
            </html>
        `;

        printWindow.document.write(printContent);
        printWindow.document.close();
        
        // Auto-print after content loads
        printWindow.onload = () => {
            printWindow.print();
        };
    };

    const formatStatusText = (status: Deliveries['status']) => {
        return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    };

    // Calculate stats
    const readyForPickupCount = deliveries.filter(d => d.status === 'ready_for_pickup').length;
    const inTransitCount = deliveries.filter(d => d.status === 'in_transit').length;
    const deliveredCount = deliveries.filter(d => d.status === 'delivered').length;
    const lowStockItems = inventory.filter(item => item.status !== 'Adequate').length;

    return (
        <div className="min-h-screen bg-gray-50/50">
            {role === 'Logistics Manager' || role === 'administrator' || role === 'logistics' ? (
                <div className="p-6 space-y-6">
                    {/* Header Section */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">Logistics Dashboard</h1>
                            <p className="text-gray-600">Manage deliveries and monitor inventory levels</p>
                        </div>
                        <div className="flex gap-3">
                            <button 
                                onClick={() => setActiveTab('it')}
                                className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors border border-red-200"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                <span>IT Support</span>
                            </button>
                            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                <span>New Delivery</span>
                            </button>
                        </div>
                    </div>

                    {/* Quick Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-gray-500 text-sm font-medium mb-2">Total Inventory</h3>
                                    <p className="text-3xl font-bold text-gray-900">{totalInventory}</p>
                                    <p className="text-green-500 text-sm font-medium mt-1">Items in stock</p>
                                </div>
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-gray-500 text-sm font-medium mb-2">Ready for Pickup</h3>
                                    <p className="text-3xl font-bold text-blue-600">{readyForPickupCount}</p>
                                    <p className="text-blue-500 text-sm font-medium mt-1">Awaiting delivery</p>
                                </div>
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-gray-500 text-sm font-medium mb-2">In Transit</h3>
                                    <p className="text-3xl font-bold text-yellow-600">{inTransitCount}</p>
                                    <p className="text-yellow-500 text-sm font-medium mt-1">Active deliveries</p>
                                </div>
                                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-gray-500 text-sm font-medium mb-2">Low Stock Items</h3>
                                    <p className="text-3xl font-bold text-red-600">{lowStockItems}</p>
                                    <p className="text-red-500 text-sm font-medium mt-1">Need restocking</p>
                                </div>
                                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                        {/* Delivery Management */}
                        <div className="xl:col-span-2 space-y-6">
                            {/* Filters */}
                            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Delivery Management</h3>
                                        <p className="text-gray-600">Track and manage all delivery assignments</p>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        <button
                                            onClick={() => setFilterStatus('all')}
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                                filterStatus === 'all' 
                                                    ? 'bg-blue-600 text-white shadow-sm' 
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                        >
                                            All Deliveries
                                        </button>
                                        {Object.keys(statusColors).map(status => (
                                            <button
                                                key={status}
                                                onClick={() => setFilterStatus(status)}
                                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                                    filterStatus === status 
                                                        ? 'bg-blue-600 text-white shadow-sm' 
                                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                }`}
                                            >
                                                {formatStatusText(status as Deliveries['status'])}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Deliveries List */}
                            <div className="space-y-4">
                                {filteredDeliveries.reverse().map((delivery) => (
                                    <div key={delivery.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                                        <div className="p-6">
                                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                                <div className="flex-1">
                                                    <div className="flex items-start justify-between mb-4">
                                                        <div>
                                                            <h3 className="text-xl font-semibold text-gray-900 capitalize">
                                                                {delivery.type} Delivery
                                                            </h3>
                                                            <p className="text-gray-600 mt-1">{delivery.description}</p>
                                                        </div>
                                                        <span className={`px-3 py-2 text-sm rounded-full font-medium ${statusColors[delivery.status]}`}>
                                                            {formatStatusText(delivery.status)}
                                                        </span>
                                                    </div>

                                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                                                        <div>
                                                            <span className="font-medium text-gray-700">Quantity:</span>
                                                            <p className="text-gray-900">{delivery.quantity} units</p>
                                                        </div>
                                                        <div>
                                                            <span className="font-medium text-gray-700">From:</span>
                                                            <p className="text-gray-900">{delivery.from}</p>
                                                        </div>
                                                        <div>
                                                            <span className="font-medium text-gray-700">To:</span>
                                                            <p className="text-gray-900">{delivery.to_department}</p>
                                                        </div>
                                                    </div>

                                                    <div className="mt-4">
                                                        <span className="font-medium text-gray-700">Landmark:</span>
                                                        <p className="text-gray-900">{delivery.landmark}</p>
                                                    </div>
                                                </div>

                                                <div className="flex flex-col gap-2">
                                                    <button
                                                        onClick={() => handleViewDetails(delivery)}
                                                        className="px-4 py-2 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                        <span>View Details</span>
                                                    </button>
                                                    {delivery.status === 'ready_for_pickup' && (
                                                        <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                                                            Update Status
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {filteredDeliveries.length === 0 && (
                                    <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                                        <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                        </svg>
                                        <h3 className="text-lg font-medium text-gray-900 mb-2">No deliveries found</h3>
                                        <p className="text-gray-600">No deliveries match your current filter criteria.</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Inventory & Quick Actions */}
                        <div className="space-y-6">
                            {/* Inventory Overview */}
                            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                                <h2 className="text-xl font-semibold text-gray-800 mb-4">Inventory Overview</h2>
                                <div className="space-y-4">
                                    {inventory.map((item) => (
                                        <div key={item.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow">
                                            <div className="flex justify-between items-start mb-2">
                                                <h4 className="font-medium text-gray-900">{item.name}</h4>
                                                <span className={`px-2 py-1 text-xs rounded-full font-medium ${inventoryStatusColors[item.status as keyof typeof inventoryStatusColors]}`}>
                                                    {item.status}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-2xl font-bold text-gray-900">{item.quantity}</span>
                                                <span className="text-sm text-gray-500">threshold: {item.lowStockThreshold}</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                                                <div 
                                                    className={`h-2 rounded-full transition-all duration-300 ${
                                                        item.status === 'Adequate' ? 'bg-green-500' :
                                                        item.status === 'Low Stock' ? 'bg-yellow-500' : 'bg-red-500'
                                                    }`}
                                                    style={{ width: `${Math.min(100, (item.quantity / item.lowStockThreshold) * 100)}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                                <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
                                <div className="space-y-3">
                                    <button className="w-full text-left p-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors group">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <span className="font-medium text-blue-700 group-hover:text-blue-800">Create Supply Order</span>
                                                <p className="text-blue-600 text-sm mt-1">Request new inventory</p>
                                            </div>
                                            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                            </svg>
                                        </div>
                                    </button>
                                    
                                    <button className="w-full text-left p-4 bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg transition-colors group">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <span className="font-medium text-green-700 group-hover:text-green-800">Generate Report</span>
                                                <p className="text-green-600 text-sm mt-1">Delivery & inventory analytics</p>
                                            </div>
                                            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                            </svg>
                                        </div>
                                    </button>
                                    
                                    <button className="w-full text-left p-4 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-lg transition-colors group">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <span className="font-medium text-purple-700 group-hover:text-purple-800">Coordinate with Delivery</span>
                                                <p className="text-purple-600 text-sm mt-1">Assign and track shipments</p>
                                            </div>
                                            <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                                            </svg>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Delivery Details Modal */}
                    {showDetailsModal && selectedDelivery && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                            <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-2xl font-bold text-gray-900">Delivery Details</h2>
                                    <button
                                        onClick={() => setShowDetailsModal(false)}
                                        className="text-gray-400 hover:text-gray-600 transition-colors"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>

                                <div className="space-y-6">
                                    {/* Status Badge */}
                                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-900 capitalize">
                                                {selectedDelivery.type} Delivery
                                            </h3>
                                            <p className="text-gray-600">{selectedDelivery.description}</p>
                                        </div>
                                        <span className={`px-4 py-2 text-sm rounded-full font-medium ${statusColors[selectedDelivery.status]}`}>
                                            {formatStatusText(selectedDelivery.status)}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <h4 className="font-semibold text-gray-700 border-b pb-2">Delivery Information</h4>
                                            <div className="space-y-3">
                                                <div>
                                                    <span className="font-medium text-gray-700">Quantity:</span>
                                                    <p className="text-gray-900">{selectedDelivery.quantity} units</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-700">For:</span>
                                                    <p className="text-gray-900">{selectedDelivery.for}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-700">Landmark:</span>
                                                    <p className="text-gray-900">{selectedDelivery.landmark}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-700">Created Date:</span>
                                                    <p className="text-gray-900">{new Date(selectedDelivery.created_at).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <h4 className="font-semibold text-gray-700 border-b pb-2">Route Information</h4>
                                            <div className="space-y-3">
                                                <div>
                                                    <span className="font-medium text-gray-700">From:</span>
                                                    <p className="text-gray-900">{selectedDelivery.from}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-700">To Department:</span>
                                                    <p className="text-gray-900">{selectedDelivery.to_department}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-700">Contact:</span>
                                                    <p className="text-gray-900">{selectedDelivery.contact_info}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-gray-200">
                                        <h4 className="font-semibold text-gray-700 mb-3">Logistics Actions</h4>
                                        <div className="flex space-x-3">
                                            <button 
                                                onClick={handlePrint}
                                                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm flex items-center space-x-2"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                                                </svg>
                                                <span>Print Label</span>
                                            </button>
                                            <button
                                                onClick={() => setShowDetailsModal(false)}
                                                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                            >
                                                Close
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                /* Access Denied View */
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="text-center max-w-md mx-auto p-8">
                        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
                        <p className="text-gray-600 mb-6">
                            You don't have permission to access the Logistics Management system. 
                            This area is restricted to Logistics staff, Managers and Administrators.
                        </p>
                        <button 
                            onClick={() => setActiveTab('home')}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
                        >
                            Return to Dashboard
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

type Deliveries = {
    id: number;
    type: string;
    description: string;
    quantity: number;
    from: string;
    contact_info: string;
    to_department: string;
    for: string;
    landmark: string;
    status: 'ready_for_pickup' | 'in_transit' | 'delivered';
    created_at: string;
    address_to_pick: string
}

function Delivery({ setActiveTab, deliveries }: { setActiveTab: (tab: any) => void, deliveries: Deliveries[] }) {
    const [filterStatus, setFilterStatus] = useState<string>('all');
    const [selectedDelivery, setSelectedDelivery] = useState<Deliveries | null>(null);
    const [showDetailsModal, setShowDetailsModal] = useState(false);

    // Filter deliveries based on status
    const filteredDeliveries = deliveries.filter(delivery => 
        filterStatus === 'all' || delivery.status === filterStatus
    );

    // Status colors mapping for the three statuses
    const statusColors = {
        'ready_for_pickup': `bg-blue-100 text-blue-800 `,
        'in_transit': 'bg-yellow-100 text-yellow-800',
        'delivered': 'bg-green-100 text-green-800'
    };
    

    // Status icons mapping
    const statusIcons = {
        'ready_for_pickup': (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
        ),
        'in_transit': (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
        ),
        'delivered': (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    };

    // Update delivery status
    const updateDeliveryStatus = async (deliveryId: number, newStatus: Deliveries['status']) => {
        try {
            // Simulate API call to update status
            console.log(`Updating delivery ${deliveryId} to status: ${newStatus}`);
            // await fetch(`/api/deliveries/${deliveryId}`, {
            //     method: 'PATCH',
            //     body: JSON.stringify({ status: newStatus })
            // });
            
            alert(`Delivery status updated to: ${newStatus.replace(/_/g, ' ')}`);
            router.post(`/UpdateStatusToInTransit/${deliveryId}`)
        } catch (error) {
            console.error('Failed to update delivery status:', error);
            alert('Failed to update delivery status');
        }
    };

    const handleViewDetails = (delivery: Deliveries) => {
        setSelectedDelivery(delivery);
        setShowDetailsModal(true);
    };

    const getStatusActions = (status: Deliveries['status'], deliveryId: number) => {
        switch (status) {
            case 'ready_for_pickup':
                return (
                    <button
                        onClick={() => updateDeliveryStatus(deliveryId, 'in_transit')}
                        className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <span>Start Delivery</span>
                    </button>
                );
            case 'in_transit':
                return (
                    <button
                        onClick={() => updateDeliveryStatus(deliveryId, 'delivered')}
                        className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>Mark Delivered</span>
                    </button>
                );
            case 'delivered':
                return (
                    <div className="px-4 py-2 bg-gray-100 text-gray-600 text-sm rounded-lg flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>Completed</span>
                    </div>
                );
            default:
                return null;
        }
    };

    const formatStatusText = (status: Deliveries['status']) => {
        return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    };

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Delivery Tracking</h1>
                    <p className="text-gray-600 mt-2">Manage and track your delivery assignments</p>
                </div>
                <button 
                    onClick={() => setActiveTab('it')}
                    className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors border border-red-200"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>Report Technical Issue</span>
                </button>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Assignments</p>
                            <p className="text-2xl font-bold text-gray-900">{deliveries.length}</p>
                        </div>
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 ">Ready for Pickup</p>
                            <p className="text-2xl font-bold text-blue-600">
                                {deliveries.filter(d => d.status === 'ready_for_pickup').length}
                            </p>
                        </div>
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            {statusIcons.ready_for_pickup}
                        </div>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">In Transit</p>
                            <p className="text-2xl font-bold text-yellow-600">
                                {deliveries.filter(d => d.status === 'in_transit').length}
                            </p>
                        </div>
                        <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                            {statusIcons.in_transit}
                        </div>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Delivered</p>
                            <p className="text-2xl font-bold text-green-600">
                                {deliveries.filter(d => d.status === 'delivered').length}
                            </p>
                        </div>
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            {statusIcons.delivered}
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Delivery Assignments</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => setFilterStatus('all')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                filterStatus === 'all' 
                                    ? 'bg-blue-600 text-white' 
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            All Deliveries
                        </button>
                        {Object.keys(statusColors).map(status => (
                            <button
                                key={status}
                                onClick={() => setFilterStatus(status)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    filterStatus === status 
                                        ? 'bg-blue-600 text-white' 
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                {formatStatusText(status as Deliveries['status'])}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Deliveries List */}
            <div className="space-y-4">
                {filteredDeliveries.reverse().map((delivery) => (
                    <div key={delivery.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-6">
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-900 capitalize">
                                                {delivery.type} Delivery
                                            </h3>
                                            <p className="text-gray-600 mt-1">{delivery.description}</p>
                                        </div>
                                        <div className="flex items-center space-x-2 text-black">
                                            <span className={`px-3 py-2 text-sm rounded-full font-medium flex items-center space-x-2 ${statusColors[delivery.status]}`}>
                                                {statusIcons[delivery.status]}
                                                <span>{formatStatusText(delivery.status)}</span>
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                                        <div className="flex items-center space-x-2">
                                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                            </svg>
                                            <div>
                                                <span className="font-medium text-gray-700">Quantity:</span>
                                                <p className="text-gray-900">{delivery.quantity} units</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            </svg>
                                            <div>
                                                <span className="font-medium text-gray-700">From:</span>
                                                <p className="text-gray-900">{delivery.from}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            </svg>
                                            <div>
                                                <span className="font-medium text-gray-700">Address To Pick/Landmark:</span>
                                                <p className="text-gray-900">{delivery.address_to_pick}/{delivery.landmark}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                            </svg>
                                            <div>
                                                <span className="font-medium text-gray-700">To:</span>
                                                <p className="text-gray-900">{delivery.to_department}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center space-x-2">
                                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                        <div>
                                            <span className="font-medium text-gray-700">Contact:</span>
                                            <p className="text-gray-900">{delivery.contact_info}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-2 lg:flex-col lg:items-end">
                                    {getStatusActions(delivery.status, delivery.id)}
                                    <button
                                        onClick={() => handleViewDetails(delivery)}
                                        className="px-4 py-2 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span>View Details</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {filteredDeliveries.length === 0 && (
                    <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                        <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No deliveries found</h3>
                        <p className="text-gray-600">No deliveries match your current filter criteria.</p>
                    </div>
                )}
            </div>

            {/* Delivery Details Modal */}
            {showDetailsModal && selectedDelivery && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">Delivery Details</h2>
                            <button
                                onClick={() => setShowDetailsModal(false)}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="space-y-6">
                            {/* Status Badge */}
                            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 capitalize">
                                        {selectedDelivery.type} Delivery
                                    </h3>
                                    <p className="text-gray-600">{selectedDelivery.description}</p>
                                </div>
                                <span className={`px-4 py-2 text-sm rounded-full font-medium flex items-center space-x-2 ${statusColors[selectedDelivery.status]}`}>
                                    {statusIcons[selectedDelivery.status]}
                                    <span>{formatStatusText(selectedDelivery.status)}</span>
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <h4 className="font-semibold text-gray-700 border-b pb-2">Delivery Information</h4>
                                    <div className="space-y-3">
                                        <div>
                                            <span className="font-medium text-gray-700">Quantity:</span>
                                            <p className="text-gray-900">{selectedDelivery.quantity} units</p>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-700">For:</span>
                                            <p className="text-gray-900">{selectedDelivery.for}</p>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-700">Landmark:</span>
                                            <p className="text-gray-900">{selectedDelivery.landmark}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="font-semibold text-gray-700 border-b pb-2">Route Information</h4>
                                    <div className="space-y-3">
                                        <div>
                                            <span className="font-medium text-gray-700">From:</span>
                                            <p className="text-gray-900">{selectedDelivery.from}</p>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-700">To Department:</span>
                                            <p className="text-gray-900">{selectedDelivery.to_department}</p>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-700">Contact:</span>
                                            <p className="text-gray-900">{selectedDelivery.contact_info}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-200">
                                <h4 className="font-semibold text-gray-700 mb-3">Delivery Actions</h4>
                                <div className="flex space-x-3">
                                    {getStatusActions(selectedDelivery.status, selectedDelivery.id)}
                                    <button
                                        onClick={() => setShowDetailsModal(false)}
                                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function IT({ setActiveTab, role }: { setActiveTab: (tab: any) => void, role: string }) {
    const isAuthorized = ['administrator', 'IT Specialist'].includes(role);
    const [area, setArea] = useState('');
    const [subArea, setSubArea] = useState('');
    const [disasterType, setDisasterType] = useState('');
    const [description, setDescription] = useState('');
    const [landmark, setLandmark] = useState('');
    const [image, setImage] = useState<File | null>(null);

    const {data, setData, post} = useForm({
        area: '',
        subArea: '',
        disasterType: '',
        description: '',
        landmark: '',
        image:null as File | null,
        

})

const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  if (e.target.files && e.target.files[0]) {
    setData('image', e.target.files[0]); // store File directly
  }
};

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  post('/addPost', {
    forceFormData: true, // 👈 this makes it send as multipart/form-data

  });
};

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">IT Staff Portal</h1>
            <p className="text-gray-600 mb-6">Manage disaster reports and system operations</p>
            
            {!isAuthorized ? (
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-8 max-w-2xl mx-auto">
                    <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
                            <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-yellow-800">Access Restricted</h2>
                            <p className="text-yellow-700">
                                This area requires IT Specialist privileges.
                            </p>
                        </div>
                    </div>
                    <button 
                        onClick={() => setActiveTab('home')}
                        className="w-full px-4 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors font-medium"
                    >
                        Return to Dashboard
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Post Disaster Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-semibold text-gray-800">Post Affected Disaster Area</h2>
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    </svg>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Disaster Type */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Disaster Type *
                                    </label>
                                    <select
                                        value={data.disasterType}
                                        onChange={(e) => setData('disasterType',e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-black"
                                        required
                                    >
                                        <option value="">Select Disaster Type</option>
                                        <option value="typhoon">Typhoon</option>
                                        <option value="flood">Flood</option>
                                        <option value="earthquake">Earthquake</option>
                                        <option value="landslide">Landslide</option>
                                        <option value="volcanic">Volcanic Eruption</option>
                                        <option value="fire">Fire</option>
                                        <option value="tsunami">Tsunami</option>
                                        <option value="drought">Drought</option>
                                    </select>
                                </div>

                                {/* Region Selection */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Region *
                                    </label>
                                    <select
  value={data.area} 
  onChange={(e) => {
    const selectedArea = e.target.value;
    setData('area', selectedArea);
    setArea(selectedArea); // ✅ use the new value, not data.area
    setSubArea('');        // optional: reset sub-area when region changes
  }}
  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-black"
  required
>
                                        <option value="">Select Region</option>
                                        <option value="Luzon">Luzon</option>
                                        <option value="Visayas">Visayas</option>
                                        <option value="Mindanao">Mindanao</option>
                                    </select>
                                </div>

                                {/* Province/City Selection */}
                                {area && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            {area === 'Luzon' ? 'Province/City *' : 
                                             area === 'Visayas' ? 'Island Group/Province *' : 
                                             'Region/Province *'}
                                        </label>
                                        <select
                                            value={data.subArea} 
                                            onChange={(e) => {setData('subArea', e.target.value); setArea(data.area)}}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-black"
                                            required
                                        >
                                            <option value="">Select {area === 'Luzon' ? 'Province/City' : 'Area'}</option>
                                            
                                            {area === 'Luzon' && (
                                                <>
                                                    <option value="metro-manila">Metro Manila</option>
                                                    <option value="makati">Makati City</option>
                                                    <option value="quezon-city">Quezon City</option>
                                                    <option value="manila">Manila</option>
                                                    <option value="baguio">Baguio City</option>
                                                    <option value="pampanga">Pampanga</option>
                                                    <option value="bulacan">Bulacan</option>
                                                    <option value="laguna">Laguna</option>
                                                    <option value="cavite">Cavite</option>
                                                    <option value="batangas">Batangas</option>
                                                    <option value="rizal">Rizal</option>
                                                    <option value="benguet">Benguet</option>
                                                    <option value="la-union">La Union</option>
                                                    <option value="pangasinan">Pangasinan</option>
                                                    <option value="ilocos-sur">Ilocos Sur</option>
                                                    <option value="ilocos-norte">Ilocos Norte</option>
                                                    <option value="cagayan">Cagayan</option>
                                                    <option value="isabela">Isabela</option>
                                                    <option value="nueva-ecija">Nueva Ecija</option>
                                                    <option value="tarlac">Tarlac</option>
                                                    <option value="zambales">Zambales</option>
                                                    <option value="bataan">Bataan</option>
                                                    <option value="quezon">Quezon Province</option>
                                                    <option value="camarines-sur">Camarines Sur</option>
                                                    <option value="albay">Albay</option>
                                                    <option value="sorsogon">Sorsogon</option>
                                                    <option value="masbate">Masbate</option>
                                                    <option value="catanduanes">Catanduanes</option>
                                                </>
                                            )}
                                            
                                            {data.area === 'Visayas' && (
                                                <>
                                                    <option value="cebu">Cebu</option>
                                                    <option value="cebu-city">Cebu City</option>
                                                    <option value="mandaue">Mandaue City</option>
                                                    <option value="lapu-lapu">Lapu-Lapu City</option>
                                                    <option value="bohol">Bohol</option>
                                                    <option value="negros-oriental">Negros Oriental</option>
                                                    <option value="siquijor">Siquijor</option>
                                                    <option value="leyte">Leyte</option>
                                                    <option value="tacloban">Tacloban City</option>
                                                    <option value="samar">Samar</option>
                                                    <option value="eastern-samar">Eastern Samar</option>
                                                    <option value="northern-samar">Northern Samar</option>
                                                    <option value="biliran">Biliran</option>
                                                    <option value="panay">Panay Island</option>
                                                    <option value="iloilo">Iloilo</option>
                                                    <option value="iloilo-city">Iloilo City</option>
                                                    <option value="capiz">Capiz</option>
                                                    <option value="aklan">Aklan</option>
                                                    <option value="antique">Antique</option>
                                                    <option value="guimaras">Guimaras</option>
                                                    <option value="negros-occidental">Negros Occidental</option>
                                                    <option value="bacolod">Bacolod City</option>
                                                </>
                                            )}
                                            
                                            {data.area === 'Mindanao' && (
                                                <>
                                                    <option value="davao">Davao Region</option>
                                                    <option value="davao-city">Davao City</option>
                                                    <option value="davao-del-sur">Davao del Sur</option>
                                                    <option value="davao-del-norte">Davao del Norte</option>
                                                    <option value="davao-oriental">Davao Oriental</option>
                                                    <option value="davao-occidental">Davao Occidental</option>
                                                    <option value="bukidnon">Bukidnon</option>
                                                    <option value="cagayan-de-oro">Cagayan de Oro City</option>
                                                    <option value="misamis-oriental">Misamis Oriental</option>
                                                    <option value="misamis-occidental">Misamis Occidental</option>
                                                    <option value="camiguin">Camiguin</option>
                                                    <option value="zamboanga">Zamboanga Peninsula</option>
                                                    <option value="zamboanga-city">Zamboanga City</option>
                                                    <option value="zamboanga-del-sur">Zamboanga del Sur</option>
                                                    <option value="zamboanga-del-norte">Zamboanga del Norte</option>
                                                    <option value="zamboanga-sibugay">Zamboanga Sibugay</option>
                                                    <option value="basilan">Basilan</option>
                                                    <option value="sulu">Sulu</option>
                                                    <option value="tawi-tawi">Tawi-Tawi</option>
                                                    <option value="cotabato">Cotabato</option>
                                                    <option value="south-cotabato">South Cotabato</option>
                                                    <option value="sultan-kudarat">Sultan Kudarat</option>
                                                    <option value="sarangani">Sarangani</option>
                                                    <option value="general-santos">General Santos City</option>
                                                    <option value="agusan-del-norte">Agusan del Norte</option>
                                                    <option value="agusan-del-sur">Agusan del Sur</option>
                                                    <option value="surigao-del-norte">Surigao del Norte</option>
                                                    <option value="surigao-del-sur">Surigao del Sur</option>
                                                    <option value="dinagat-islands">Dinagat Islands</option>
                                                </>
                                            )}
                                        </select>
                                    </div>
                                )}

                                {/* Landmark */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Specific Landmark / Location *
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <input
                                            type="text"
                                            value={data.landmark}
                                            onChange={(e) => setData('landmark',e.target.value)}
                                            className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-black"
                                            placeholder="e.g., Near City Hall, Main Highway, Barangay Center, Evacuation Area..."
                                            required
                                        />
                                    </div>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Provide specific landmarks to help delivery teams locate the area easily
                                    </p>
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Disaster Description *
                                    </label>
                                    <textarea
                                        value={data.description}
                                        onChange={(e) => setData('description',e.target.value)}
                                        rows={4}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-black"
                                        placeholder="Provide details about the disaster situation, affected areas, immediate needs, number of affected families, and any special instructions..."
                                        required
                                    />
                                </div>

                                {/* Image Upload */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Upload Image (Optional)
                                    </label>
                                    <div className="flex items-center justify-center w-full">
                                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                <svg className="w-8 h-8 mb-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                                <p className="mb-2 text-sm text-gray-500">
                                                    <span className="font-semibold">Click to upload</span> or drag and drop
                                                </p>
                                                <p className="text-xs text-gray-500">PNG, JPG, GIF (MAX. 5MB)</p>
                                            </div>
                                            <input 
                                                type="file" 
                                                className="hidden" 
                                                accept="image/*"
                                                onChange={handleImageChange}
                                            />
                                        </label>
                                    </div>
                                    {image && (
                                        <p className="mt-2 text-sm text-green-600">
                                            Selected: {image.name}
                                        </p>
                                    )}
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                                >
                                    Post Disaster Report
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Quick Stats & Actions */}
                    <div className="space-y-6">
                        {/* Recent Reports */}
                        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Reports</h3>
                            <div className="space-y-3">
                                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                                    <p className="font-medium text-red-800 text-sm">Typhoon Alert - Cebu</p>
                                    <p className="text-red-600 text-xs">Near Cebu City Hall</p>
                                    <p className="text-red-600 text-xs">2 hours ago</p>
                                </div>
                                <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                                    <p className="font-medium text-orange-800 text-sm">Flood Warning - Manila</p>
                                    <p className="text-orange-600 text-xs">Along Pasig River</p>
                                    <p className="text-orange-600 text-xs">5 hours ago</p>
                                </div>
                                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                    <p className="font-medium text-yellow-800 text-sm">Earthquake - Davao</p>
                                    <p className="text-yellow-600 text-xs">City Center Area</p>
                                    <p className="text-yellow-600 text-xs">1 day ago</p>
                                </div>
                            </div>
                        </div>

                        {/* Location Tips */}
                        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Location Tips</h3>
                            <div className="space-y-2 text-sm text-gray-600">
                                <div className="flex items-start space-x-2">
                                    <svg className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Use specific landmarks like schools, churches, or government buildings</span>
                                </div>
                                <div className="flex items-start space-x-2">
                                    <svg className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Include street names and barangay for precise location</span>
                                </div>
                                <div className="flex items-start space-x-2">
                                    <svg className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Mention nearby hospitals or evacuation centers if applicable</span>
                                </div>
                            </div>
                        </div>

                        {/* System Status */}
                        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">System Status</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">API Services</span>
                                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Operational</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Database</span>
                                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Healthy</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Notifications</span>
                                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Active</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function News({ setActiveTab, news }: { setActiveTab: (tab: any) => void , news: News[]}) {
   
 
   return (
  <div className="min-h-screen bg-gray-100 p-4">
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Disaster Relief Feed</h1>
        <p className="text-gray-600">Latest disaster reports and relief efforts from across the country</p>
      </div>

      {/* News Feed */}
      <div className="space-y-6">
        {news.map((post) => (
          <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {/* Post Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="font-semibold text-blue-600 text-lg">
                    {post.posted_by.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{post.department}</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <span>{post.posted_by}</span>
                    <span>•</span>
                    <span>{new Date(post.created_at).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Disaster Info */}
            <div className="px-4 pt-4">
              {/* Location */}
              <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <span>{post.address}</span>
              </div>

              {/* Landmark */}
              <div className="text-sm text-gray-700 mb-4">
                <span className="font-medium">Landmark: </span>
                {post.landmark}
              </div>
            </div>

            {/* Description */}
            <div className="px-4 pb-4">
              <p className="text-gray-800 leading-relaxed">{post.description}</p>
            </div>

            {/* Image */}
            {post.image && (
              <div className="border-t border-gray-200">
                <img
                  src={`/storage/${post.image}`}
                  alt="Disaster Area"
                  className="w-full h-64 object-cover"
                />
              </div>
            )}

            {/* Engagement Stats */}
            <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
              <div className="flex justify-between text-sm text-gray-600">
                <span>📍 {post.address}</span>
                <span>🕒 {new Date(post.created_at).toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
          Load More Reports
        </button>
      </div>
    </div>
  </div>
);

}

function Home({ 
    setActiveTab, 
    role, 
    totalInventory,
    deliveries,
    news 
}: { 
    setActiveTab: (tab: any) => void;
    role: string;
    totalInventory?: number;
    deliveries?: Deliveries[];
    news?: News[];
}) {
    // Calculate stats
    const totalDeliveries = deliveries?.length || 0;
    const pendingDeliveries = deliveries?.filter(d => d.status === 'ready_for_pickup').length || 0;
    const inTransitDeliveries = deliveries?.filter(d => d.status === 'in_transit').length || 0;
    const recentNews = news?.slice(0, 3) || [];

    // Role-based quick actions
    const getQuickActions = () => {
        const baseActions = [
            {
                title: 'IT Support',
                description: 'Get technical assistance',
                icon: '🛠️',
                color: 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100',
                tab: 'it'
            },
            {
                title: 'News Feed',
                description: 'View latest updates',
                icon: '📰',
                color: 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100',
                tab: 'news'
            }
        ];

        if (role === 'Logistics Manager' || role === 'logistics' || role === 'administrator') {
            baseActions.unshift({
                title: 'Logistics',
                description: 'Manage inventory & deliveries',
                icon: '📦',
                color: 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100',
                tab: 'logistics'
            });
        }

        if (role === 'Delivery Boy' || role === 'delivery' || role === 'administrator') {
            baseActions.unshift({
                title: 'Delivery',
                description: 'Track your assignments',
                icon: '🚚',
                color: 'bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100',
                tab: 'delivery'
            });
        }

        return baseActions;
    };

    const quickActions = getQuickActions();

    // Role-based stats cards
    const getStatsCards = () => {
        const cards = [
            {
                title: 'Total Inventory',
                value: totalInventory?.toLocaleString() || '0',
                description: 'Items in stock',
                icon: '📊',
                color: 'bg-blue-50 border-blue-200 text-blue-700'
            },
            {
                title: 'Active Deliveries',
                value: (inTransitDeliveries + pendingDeliveries).toString(),
                description: 'In progress',
                icon: '📦',
                color: 'bg-orange-50 border-orange-200 text-orange-700'
            }
        ];

        if (role === 'Delivery Boy' || role === 'delivery') {
            cards.push({
                title: 'Your Assignments',
                value: deliveries?.filter(d => d.status !== 'delivered').length.toString() || '0',
                description: 'Pending tasks',
                icon: '✅',
                color: 'bg-green-50 border-green-200 text-green-700'
            });
        }

        if (role === 'IT Specialist' || role === 'it') {
            cards.push({
                title: 'Recent Posts',
                value: recentNews.length.toString(),
                description: 'Disaster reports',
                icon: '📝',
                color: 'bg-purple-50 border-purple-200 text-purple-700'
            });
        }

        return cards;
    };

    const statsCards = getStatsCards();

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Welcome to Staff Portal
                    </h1>
                    <p className="text-gray-600">
                        {role === 'administrator' && 'Administrator Dashboard - Manage all operations'}
                        {role === 'Logistics Manager' && 'Logistics Dashboard - Coordinate supplies and deliveries'}
                        {role === 'Delivery Boy' && 'Delivery Dashboard - Track your assignments'}
                        {role === 'IT Specialist' && 'IT Dashboard - Manage disaster reports and system'}
                        {!['administrator', 'Logistics Manager', 'Delivery Boy', 'IT Specialist'].includes(role) && 
                         'Staff Dashboard - Monitor your activities and tasks'}
                    </p>
                </div>
                <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-lg border border-gray-200">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-gray-700 capitalize">{role}</span>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statsCards.map((card, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 mb-2">{card.title}</p>
                                <p className="text-3xl font-bold text-gray-900">{card.value}</p>
                                <p className="text-sm text-gray-500 mt-1">{card.description}</p>
                            </div>
                            <div className="text-2xl">{card.icon}</div>
                        </div>
                    </div>
                ))}
                
                {/* System Status Card */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-2">System Status</p>
                            <p className="text-3xl font-bold text-green-600">All Systems Go</p>
                            <p className="text-sm text-green-500 mt-1">Operational</p>
                        </div>
                        <div className="text-2xl">🟢</div>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Quick Actions */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {quickActions.map((action, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveTab(action.tab)}
                                    className={`p-4 border rounded-xl text-left transition-all duration-200 hover:scale-105 ${action.color}`}
                                >
                                    <div className="flex items-center space-x-3">
                                        <span className="text-2xl">{action.icon}</span>
                                        <div>
                                            <h3 className="font-semibold">{action.title}</h3>
                                            <p className="text-sm opacity-80">{action.description}</p>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 mt-6">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h2>
                        <div className="space-y-4">
                            {deliveries?.slice(0, 3).map((delivery) => (
                                <div key={delivery.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                    <div className={`w-3 h-3 rounded-full ${
                                        delivery.status === 'delivered' ? 'bg-green-500' :
                                        delivery.status === 'in_transit' ? 'bg-yellow-500' : 'bg-blue-500'
                                    }`}></div>
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-900 capitalize">{delivery.type} Delivery</p>
                                        <p className="text-sm text-gray-600">
                                            {delivery.from} → {delivery.to_department}
                                        </p>
                                    </div>
                                    <span className={`px-2 py-1 text-xs rounded-full ${
                                        delivery.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                        delivery.status === 'in_transit' ? 'bg-yellow-100 text-yellow-800' : 
                                        'bg-blue-100 text-blue-800'
                                    }`}>
                                        {delivery.status.replace(/_/g, ' ')}
                                    </span>
                                </div>
                            ))}
                            {(!deliveries || deliveries.length === 0) && (
                                <p className="text-gray-500 text-center py-4">No recent activity</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-6">
                    {/* Recent News */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Latest News</h2>
                        <div className="space-y-4">
                            {recentNews.map((item) => (
                                <div key={item.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                                    <div className="flex items-start space-x-3">
                                        <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                                        <div className="flex-1">
                                            <p className="font-medium text-gray-900 text-sm line-clamp-2">
                                                {item.description}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {item.address} • {new Date(item.created_at).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {recentNews.length === 0 && (
                                <p className="text-gray-500 text-center py-4">No recent news</p>
                            )}
                        </div>
                        <button 
                            onClick={() => setActiveTab('news')}
                            className="w-full mt-4 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
                        >
                            View All News
                        </button>
                    </div>

                    {/* Quick Stats */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">At a Glance</h2>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                <span className="text-gray-600">Total Deliveries</span>
                                <span className="font-semibold text-gray-900">{totalDeliveries}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                <span className="text-gray-600">Ready for Pickup</span>
                                <span className="font-semibold text-blue-600">{pendingDeliveries}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                <span className="text-gray-600">In Transit</span>
                                <span className="font-semibold text-yellow-600">{inTransitDeliveries}</span>
                            </div>
                            <div className="flex justify-between items-center py-2">
                                <span className="text-gray-600">Completed</span>
                                <span className="font-semibold text-green-600">
                                    {deliveries?.filter(d => d.status === 'delivered').length || 0}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Emergency Contacts */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Emergency Contacts</h2>
                        <div className="space-y-3">
                            <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
                                <span className="text-xl">🚨</span>
                                <div>
                                    <p className="font-medium text-red-800">Emergency Hotline</p>
                                    <p className="text-sm text-red-600">911 / 8888</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                                <span className="text-xl">🏥</span>
                                <div>
                                    <p className="font-medium text-blue-800">Medical Emergency</p>
                                    <p className="text-sm text-blue-600">(02) 8711-1001</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                                <span className="text-xl">🔧</span>
                                <div>
                                    <p className="font-medium text-green-800">IT Support</p>
                                    <p className="text-sm text-green-600">Internal: Ext. 101</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}