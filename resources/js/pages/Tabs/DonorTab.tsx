import { useState } from "react";
import {router } from "@inertiajs/react"

function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard Overview</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium mb-2">Total Donations</h3>
          <p className="text-3xl font-bold text-gray-900">24</p>
          <p className="text-green-500 text-sm font-medium mt-1">+3 this month</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium mb-2">Amount Donated</h3>
          <p className="text-3xl font-bold text-gray-900">$12,750</p>
          <p className="text-blue-500 text-sm font-medium mt-1">+12% increase</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium mb-2">Impact Score</h3>
          <p className="text-3xl font-bold text-gray-900">89/100</p>
          <p className="text-purple-500 text-sm font-medium mt-1">Top 15% donor</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Medical Supplies Donation</p>
              <p className="text-gray-500 text-sm">50 kits • 2 days ago</p>
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Completed</span>
          </div>
          
          <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Flood Relief Funds</p>
              <p className="text-gray-500 text-sm">$1,000 • 1 week ago</p>
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Completed</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function Donation() {
  return(
    <div>

    </div>
  )
}

function Info( {name, email}: {name:string; email:string}) {
  const [userInfo, setUserInfo] = useState({
    name: name,
    email: email,
    phone: "+1 (555) 123-4567",
    address: "123 Main St, City, State 12345"
  })

  const [isEditing, setIsEditing] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setIsEditing(false)
    console.log("User info updated:", userInfo)
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Your Information</h1>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Profile Details</h2>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            {isEditing ? "Cancel" : "Edit"}
          </button>
        </div>

        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                value={userInfo.name}
                onChange={(e) => setUserInfo(prev => ({...prev, name: e.target.value}))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-black"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={userInfo.email}
                onChange={(e) => setUserInfo(prev => ({...prev, email: e.target.value}))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-black"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="tel"
                value={userInfo.phone}
                onChange={(e) => setUserInfo(prev => ({...prev, phone: e.target.value}))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-black"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <textarea
                value={userInfo.address}
                onChange={(e) => setUserInfo(prev => ({...prev, address: e.target.value}))}
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              Save Changes
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <p className="p-3 bg-gray-50 rounded-lg border border-gray-200 text-black">{name}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <p className="p-3 bg-gray-50 rounded-lg border border-gray-200 text-black">{email}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <p className="p-3 bg-gray-50 rounded-lg border border-gray-200 text-black">{userInfo.phone}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <p className="p-3 bg-gray-50 rounded-lg border border-gray-200 text-black">{userInfo.address}</p>
            </div>
          </div>
        )}
      </div>

      {/* Donation History */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Donation History</h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 border border-gray-100 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Medical Supplies</p>
              <p className="text-gray-500 text-sm">January 15, 2024</p>
            </div>
            <span className="text-green-600 font-semibold">50 kits</span>
          </div>
          
          <div className="flex justify-between items-center p-3 border border-gray-100 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Flood Relief</p>
              <p className="text-gray-500 text-sm">January 10, 2024</p>
            </div>
            <span className="text-green-600 font-semibold">$1,000</span>
          </div>
        </div>
      </div>
    </div>
  )
}



export default function DonorTab({name, email}:{name:string; email:string }) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "donation" | "info">("dashboard")

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Tabs */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            {["dashboard", "donation", "info"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-4 py-4 border-b-2 font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? "border-red-500 text-red-700"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </button>
               
            ))} 
            <button onClick={ ()=> router.post('/logout')} >Logout</button>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "donation" && <Donation />}
        {activeTab === "info" && <Info name = {name} email = {email} />}
      </div>
    </div>
  )
}