import { useState } from 'react';
import {router, useForm} from '@inertiajs/react';

type FundsDonators = {
id:number;donarorsID:number;to:string;for:string;payment_method:string;amount:number;from:string;description:string;created_at:string;
}

type GoodsDonators = {
  address_to_pick:string;id:number;type:string; description:string; quantity:number; from:string; contact_info:string; to_department:string; for:string; landmark:string; status:'ready_for_pickup' | 'in_transit' | 'delivered'; created_at:string
}

function Dashboard({activeDonators, goodsDonators,fundsDonators , totalBoxes,totalFunds,totalStaffs,totalUsers}:{activeDonators:number,fundsDonators:FundsDonators[];goodsDonators:GoodsDonators[];totalFunds:number;totalBoxes:number;totalStaffs:number;totalUsers:number}) {
  const stats = {
    totalUsers: 1247,
    totalStaff: 89,
    activeDonations: 156,
    pendingRequests: 23,
    totalFunds: 125000,
    storageCapacity: 78
  };

  const recentActivity = [
    { id: 1, user: 'John Doe', action: 'Made donation', amount: '$500', time: '2 hours ago' },
    { id: 2, user: 'Sarah Wilson', action: 'Requested assistance', type: 'Medical supplies', time: '4 hours ago' },
    { id: 3, user: 'Mike Johnson', action: 'Volunteer registered', role: 'Field Worker', time: '1 day ago' },
    { id: 4, user: 'Emergency Team', action: 'Disaster reported', location: 'Coastal Area', time: '1 day ago' }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <div className="text-sm text-gray-500">Last updated: Today, 10:30 AM</div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Total Users */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-500 text-sm font-medium mb-2">Total Users</h3>
              <p className="text-3xl font-bold text-gray-900">{totalUsers.toLocaleString()}</p>
              
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Total Staff */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-500 text-sm font-medium mb-2">Staff Members</h3>
              <p className="text-3xl font-bold text-gray-900">{totalStaffs}</p>
              
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
              </svg>
            </div>
          </div>
        </div>

        {/* Active Donations */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-500 text-sm font-medium mb-2">Active Donations</h3>
              <p className="text-3xl font-bold text-gray-900">{activeDonators}</p>
              
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Pending Requests 
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-500 text-sm font-medium mb-2">Pending Requests</h3>
              <p className="text-3xl font-bold text-gray-900">{stats.pendingRequests}</p>
              <p className="text-orange-500 text-sm font-medium mt-1">Requires attention</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
        </div>*/}

        {/* Total Funds */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-500 text-sm font-medium mb-2">Total Funds</h3>
              <p className="text-3xl font-bold text-gray-900">${totalFunds.toLocaleString()}</p>
              
            </div>
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
          </div>
        </div>

        {/* Storage Capacity */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between"> 
            <div>
              <h3 className="text-gray-500 text-sm font-medium mb-2">Total Boxes from Storage</h3>
              <p className="text-3xl font-bold text-gray-900">{totalBoxes}</p>
              <p className="text-red-500 text-sm font-medium mt-1">Almost full</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Goods Donation</h2>
          <div className="space-y-4">
            {goodsDonators.reverse().slice(goodsDonators.length-5,goodsDonators.length ).map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{activity.from}</p>
                   
                  </div>
                </div>
                <span className="text-sm text-gray-600">
                  {activity.type }
                </span>
              </div>
            ))}
          </div>
        </div>
            {/*Recent Funds Donations */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Funds Donation</h2>
          <div className="space-y-4">
            {fundsDonators.slice(fundsDonators.length-5,fundsDonators.length).reverse().map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{activity.from}</p>
                  
                  </div>
                </div>
                <span className="text-sm text-gray-600">
                  {activity.amount }
                </span>
              </div>
            ))}
          </div>
        </div>


        

        {/* Quick Actions
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full text-left p-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors">
              <div className="flex items-center justify-between">
                <span className="font-medium text-blue-700">Manage Users</span>
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
            </button>

            <button className="w-full text-left p-4 bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg transition-colors">
              <div className="flex items-center justify-between">
                <span className="font-medium text-green-700">Staff Management</span>
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                </svg>
              </div>
            </button>

            <button className="w-full text-left p-4 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-lg transition-colors">
              <div className="flex items-center justify-between">
                <span className="font-medium text-purple-700">View Reports</span>
                <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </button>
          </div>
        </div>
        */}
        
      
      </div>
    </div>
  );
}

function UserList({ donors }: { donors: Donors[] }) {
  const [users, setUsers] = useState(donors);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleUserStatus = (userId: number) => {
    setUsers(users.map(user =>
      user.id === userId
        ? { ...user, status: user.status === 'Active' ? 'Offline' : 'Active' }
        : user
    ));
  };

  // Calculate donations count (you might want to add this to your Donors type)
  const getDonationsCount = (userId: number) => {
    // Mock donations count - replace with actual data from your backend
    const donationsMap: { [key: number]: number } = {
      1: 12,
      2: 8,
      3: 3,
      4: 15,
      5: 6
    };
    return donationsMap[userId] || 0;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Donor Management</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          Add New Donor
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search donors by name, email, or role..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
       
        </div>
      </div>

      {/* Donors Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Donor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Join Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Goods Donated</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">funds Donated</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-600">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      user.role === 'donor' ? 'bg-blue-100 text-blue-800' :
                      user.role === 'volunteer' ? 'bg-green-100 text-green-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(user.created_at)}
                  </td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.totalBoxesDonated} {user.totalBoxesDonated > 1 ? 'boxes 📦📦📦' : user.totalBoxesDonated == 0  ?' ' : 'box 📦' } 
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ₱{user.funds_donated}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button className="text-blue-600 hover:text-blue-900">Edit</button>
                    <button
                      onClick={() => toggleUserStatus(user.id)}
                      className={`${
                        user.status === 'Active' ? 'text-orange-600 hover:text-orange-900' : 'text-green-600 hover:text-green-900'
                      }`}
                    >
                      {user.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}



function StaffsList({ staffs: initialStaffs }: { staffs: Staffs[] }) {
  const [staffs, setStaffs] = useState(initialStaffs);
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staffs | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);

  const { data, setData, post, processing } = useForm({
    name: '',
    email: '',
    role: '',
    department: ''
  });

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    post('/addStaff', {
      onSuccess: () => {
        setShowAddStaff(false);
        // Reset form
        setData({
          name: '',
          email: '',
          role: '',
          department: ''
        });
      }
    });
  };

  const handleEditStaff = (staff: Staffs) => {
    setEditingStaff(staff);
    // Pre-fill the form with staff data
    setData({
      name: staff.name || '',
      email: staff.email || '',
      role: staff.role || '',
      department: staff.department || ''
    });
    setShowEditModal(true);
  };

  const handleUpdateStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStaff) return;

    post(`/updateStaff/${editingStaff.id}`, {
      onSuccess: () => {
        setShowEditModal(false);
        setEditingStaff(null);
        // Reset form
        setData({
          name: '',
          email: '',
          role: '',
          department: ''
        });
      }
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Staff Management</h1>
        <button
          onClick={() => setShowAddStaff(true)}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          Add New Staff
        </button>
      </div>

      {/* Add Staff Modal */}
      {showAddStaff && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Add New Staff Member</h2>
            <form onSubmit={handleAddStaff} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-black"
                  value={data.name}
                  onChange={(e) => setData('name', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-black"
                  value={data.email}
                  onChange={(e) => setData('email', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-black"
                  value={data.role}
                  onChange={(e) => setData('role', e.target.value)}
                >
                  <option value="">Select Role</option>
                  <option value="Logistics Manager">Logistics Manager</option>
                  <option value="IT Specialist">IT Specialist</option>
                  <option value="Delivery Boy">Delivery Boy</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-black"
                  value={data.department}
                  onChange={(e) => setData('department', e.target.value)}
                >
                  <option value="">Select Department</option>
                  <option value="Department Of Buang">Department Of Buang</option>
                  <option value="Department Of Pogi">Department Of Pogi</option>
                  <option value="Department Of Handsome">Department Of Handsome</option>
                  <option value="Department Of Gwapo">Department Of Gwapo</option>
                  <option value="Department Of Luzon">Department Of Luzon</option>
                  <option value="Department Of Visayas">Department Of Visayas</option>
                  <option value="Department Of Mindanao">Department Of Mindanao</option>
                </select>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddStaff(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  disabled={processing}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400"
                  disabled={processing}
                >
                  {processing ? 'Adding...' : 'Add Staff'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Staff Modal */}
      {showEditModal && editingStaff && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Edit Staff Member</h2>
            <form onSubmit={handleUpdateStaff} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                  value={data.name}
                  onChange={(e) => setData('name', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                  value={data.email}
                  onChange={(e) => setData('email', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                  value={data.role}
                  onChange={(e) => setData('role', e.target.value)}
                >
                  <option value="">Select Role</option>
                  <option value="Logistics Manager">Logistics Manager</option>
                  <option value="IT Specialist">IT Specialist</option>
                  <option value="Delivery Boy">Delivery Boy</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                  value={data.department}
                  onChange={(e) => setData('department', e.target.value)}
                >
                  <option value="">Select Department</option>
                  <option value="Department Of Buang">Department Of Buang</option>
                  <option value="Department Of Pogi">Department Of Pogi</option>
                  <option value="Department Of Handsome">Department Of Handsome</option>
                  <option value="Department Of Gwapo">Department Of Gwapo</option>
                  <option value="Department Of Luzon">Department Of Luzon</option>
                  <option value="Department Of Visayas">Department Of Visayas</option>
                  <option value="Department Of Mindanao">Department Of Mindanao</option>
                </select>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingStaff(null);
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  disabled={processing}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
                  disabled={processing}
                >
                  {processing ? 'Updating...' : 'Update Staff'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {staffs.map((staff) => (
          <div key={staff.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-lg font-semibold text-green-600">
                  {staff.name?.split(' ').map(n => n[0]).join('') || 'SU'}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{staff.name || 'Unknown Name'}</h3>
                <p className="text-sm text-gray-500">{staff.email || 'No email'}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Role:</span>
                <span className="text-sm font-medium text-gray-900">{staff.role || 'No role'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Department:</span>
                <span className="text-sm font-medium text-gray-900">
                  {staff.department || 'No department'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Status:</span>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  staff.status === 'Active' ? 'bg-green-100 text-green-800' : 
                  staff.status === 'On Leave' ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-red-100 text-red-800'
                }`}>
                  {staff.status || 'Unknown'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Join Date:</span>
                <span className="text-sm text-gray-900">{formatDate(staff.created_at)}</span>
              </div>
            </div>

            <div className="mt-4 flex space-x-2">
              <button 
                onClick={() => handleEditStaff(staff)}
                className="flex-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                Edit
              </button>
             
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type Staffs = {
  id: number;
  name: string;
  email: string;
  status: string;
  role: string;
  created_at: string;
  department: string

}
type Donors = {
id:number; name:string; email:string; status: string; role:string; created_at:string;funds_donated:number;totalBoxesDonated:number;
}


export default function AdminTab( {activeDonators,fundsDonators,goodsDonators,totalFunds,totalBoxes, totalStaffs, totalUsers,name, donors, staffs}: {activeDonators:number,fundsDonators:FundsDonators[];goodsDonators:GoodsDonators[];totalFunds:number;totalBoxes:number;totalStaffs:number;totalUsers:number;name:string; donors:Donors[]; staffs:Staffs[]} ) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'staff'>('dashboard');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <span className="text-2xl font-bold text-blue-600">DisasterAid Admin</span>
              
              {/* Navigation Tabs */}
              <div className="flex space-x-4">
                {[
                  { key: 'dashboard', label: 'Dashboard' },
                  { key: 'users', label: 'Users' },
                  { key: 'staff', label: 'Staff' }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`px-3 py-2 rounded-lg font-medium transition-colors duration-200 ${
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
              <span className="text-gray-700">Admin {name}</span>
              <button onClick={()=> router.post('/logout')} className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900 transition-colors">
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div>
        {activeTab === 'dashboard' && <Dashboard activeDonators ={activeDonators} fundsDonators={fundsDonators} goodsDonators={goodsDonators} totalBoxes={totalBoxes} totalFunds={totalFunds} totalStaffs={totalStaffs} totalUsers={totalUsers} />}
        {activeTab === 'users' && <UserList donors={donors} />}
        {activeTab === 'staff' && <StaffsList staffs={staffs} />}
      </div>
    </div>
  );
}