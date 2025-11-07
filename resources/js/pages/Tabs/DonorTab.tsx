import { useState } from "react";
import { router, useForm } from "@inertiajs/react"
import { Divide } from "lucide-react";

function Dashboard({fundsDonation,  totalFunds,donation }: {fundsDonation:FundsDonation[]; totalFunds:number;donation: Donation[] }) {
  // Calculate donation stats
  const totalDonations = donation.length
  const fundsDonations = fundsDonation.length
  const totalItems = donation.reduce((sum, item) => sum + item.quantity, 0)
  const pendingDonations = donation.filter(d => d.status === 'in_transit').length
  const completedDonations = donation.filter(d => d.status === 'delivered').length
  const approvedDonations = donation.filter(d => d.status === 'ready_for_pickup').length

  // Donation status colors
  const statusColors = {
    'in_transit': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
    'ready_for_pickup': 'bg-blue-100 text-blue-800 border border-blue-200',
    'delivered': 'bg-green-100 text-green-800 border border-green-200',
    'rejected': 'bg-red-100 text-red-800 border border-red-200'
  }

  const formatStatus = (status: string) => {
    return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
        <div className="text-sm text-gray-500">
          Welcome back! Here's your donation summary
        </div>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-500 text-sm font-medium mb-2">Total Donations</h3>
              <p className="text-3xl font-bold text-gray-900">{totalDonations}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
          </div>
          <p className="text-green-500 text-sm font-medium mt-2">+{completedDonations} completed</p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
  <div className="flex items-center justify-between">
    <div>
      <h3 className="text-gray-500 text-sm font-medium mb-2">Total Funds Donated</h3>
      <p className="text-3xl font-bold text-gray-900">₱{totalFunds}</p>
    </div>
    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
      </svg>
    </div>
  </div>
  <p className="text-green-500 text-sm font-medium mt-2">+{completedDonations} successful donations</p>
</div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-500 text-sm font-medium mb-2">Items Donated</h3>
              <p className="text-3xl font-bold text-gray-900">{totalItems}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
          <p className="text-blue-500 text-sm font-medium mt-2">Across {totalDonations} donations</p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-500 text-sm font-medium mb-2">Pending</h3>
              <p className="text-3xl font-bold text-yellow-600">{pendingDonations}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-gray-500 text-sm font-medium mt-2">In progress</p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-500 text-sm font-medium mb-2">Approved</h3>
              <p className="text-3xl font-bold text-blue-600">{approvedDonations}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-green-500 text-sm font-medium mt-2">Ready for pickup</p>
        </div>
      </div>

      {/* Recent Activity & Donation History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Funds Donation</h2>
          <div className="space-y-4">
            {fundsDonation.slice(fundsDonations-3, fundsDonations).reverse().map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                
                    <p className="font-medium text-gray-900 capitalize"> ₱{item.amount}</p>
                   
                  </div>
           
           
            ))}
          </div>
        </div>

        {/* Donation History Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Donation History</h2>
            <span className="text-sm text-gray-500">{donation.length} total</span>
          </div>

          {donation.length === 0 ? (
            <div className="text-center py-8">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Donations Yet</h3>
              <p className="text-gray-600">Start making a difference by donating to relief efforts.</p>
            </div>
          ) : (
            <div className="space-y-4 max-h-80 overflow-y-auto">
              {donation.map((donationItem) => (
                <div key={donationItem.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 capitalize">{donationItem.type}</h3>
                      <p className="text-gray-600 text-sm mt-1 line-clamp-1">{donationItem.description}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                      statusColors[donationItem.status as keyof typeof statusColors] || 'bg-gray-100 text-gray-800'
                    }`}>
                      {formatStatus(donationItem.status)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-sm mb-2">
                    <div>
                      <span className="font-medium text-gray-700">Qty:</span>
                      <span className="text-gray-900 ml-1">{donationItem.quantity}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">To:</span>
                      <span className="text-gray-900 ml-1">{donationItem.to_department}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>{new Date(donationItem.created_at).toLocaleDateString()}</span>
                    <span>{donationItem.landmark}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Donation Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 border border-gray-200 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{totalDonations}</div>
            <div className="text-sm text-gray-600">Total Donations</div>
          </div>
          <div className="text-center p-4 border border-gray-200 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">{pendingDonations}</div>
            <div className="text-sm text-gray-600">In Transit</div>
          </div>
          <div className="text-center p-4 border border-gray-200 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{completedDonations}</div>
            <div className="text-sm text-gray-600">Delivered</div>
          </div>
          <div className="text-center p-4 border border-gray-200 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{approvedDonations}</div>
            <div className="text-sm text-gray-600">Approved</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Donation({ email, id, address, contact_no, news, name }: { email: string; id: number; address: string; contact_no: string; news: News[], name: string }) {
    const [showGoodsForm, setShowGoodsForm] = useState(false);
    const [selectedPost, setSelectedPost] = useState<News | null>(null);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [selectedAmount, setSelectedAmount] = useState('');
    const [customAmount, setCustomAmount] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('gcash');
    const [isProcessing, setIsProcessing] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [showVerificationForm, setVerificationForm] = useState(false);
    const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '', '', '', '']);
    const [generatedCode, setGeneratedCode] = useState('');
    const [verificationError, setVerificationError] = useState('');

    const { data, setData, post } = useForm({
        email: email || '',
        donatorsID: id || 0,
        category: '',
        quantity: '',
        description: '',
        contactInfo: contact_no || '',
        donationTo: '',
        donatedBy: '',
        for: '',
        landmark: '',
        addressToPick: address || '',
        amount: '',
        payment_method: '',
        disaster_area: '',
        department: '',
        from: name || '',
        code: ''
    });

    const donationAmounts = [
        { value: '100', label: '₱100' },
        { value: '500', label: '₱500' },
        { value: '1000', label: '₱1,000' },
        { value: '2000', label: '₱2,000' },
        { value: '5000', label: '₱5,000' },
    ];

    const handleGoodsDonation = (post: News) => {
        try {
            setSelectedPost(post);
            setShowGoodsForm(true);
            setData('donationTo', post.department || '');
            setData('donatedBy', name || '');
            setData('for', post.address || '');
            setData('landmark', post.landmark || '');
        } catch (error) {
            console.error('Error in handleGoodsDonation:', error);
        }
    };

    const handleGoodsSubmit = (e: React.FormEvent) => {
        try {
            e.preventDefault();
            setShowGoodsForm(false);
            setSelectedPost(null);
            alert('Make Sure to ready the supplies before the delivery will come');
            post('/addToDelivery');
        } catch (error) {
            console.error('Error in handleGoodsSubmit:', error);
        }
    };

    const handleFundsDonation = (post: News) => {
        try {
            setSelectedPost(post);
            setShowPaymentModal(true);
            setShowConfirm(false);
            setData('donationTo', post.department || '');
            setData('donatedBy', name || '');
            setData('for', post.address || '');
            setData('landmark', post.landmark || '');
        } catch (error) {
            console.error('Error in handleFundsDonation:', error);
        }
    };

    const handleQuickAmountSelect = (amount: string) => {
        try {
            setSelectedAmount(amount);
            setCustomAmount('');
        } catch (error) {
            console.error('Error in handleQuickAmountSelect:', error);
        }
    };

    const handleConfirm = () => {
        try {
            const finalAmount = selectedAmount === 'custom' ? customAmount : selectedAmount;
            
            if (!finalAmount || parseFloat(finalAmount) <= 0) {
                alert('Please enter a valid donation amount');
                return;
            }

            const newCode = Math.floor(100000000 + Math.random() * 900000000).toString();
            setGeneratedCode(newCode);
            setData('code', newCode);
            setData('amount', finalAmount);
            setData('payment_method', paymentMethod);
            setShowConfirm(true);
        } catch (error) {
            console.error('Error in handleConfirm:', error);
        }
    };

    const handlePayment = () => {
        try {
            console.log(data.code);
            setIsProcessing(true);
            
            post('/getPaymentCode', {
                onSuccess: () => {
                    alert('Verification code sent to your email!');
                    setShowPaymentModal(false);
                    setVerificationForm(true);
                    setIsProcessing(false);
                },
                onError: () => {
                    alert('Failed to send verification code');
                    setIsProcessing(false);
                }
            });
        } catch (error) {
            console.error('Error in handlePayment:', error);
            setIsProcessing(false);
        }
    };

    const handleVerificationInput = (index: number, value: string) => {
        try {
            if (value.length <= 1 && /^\d*$/.test(value)) {
                const newCode = [...verificationCode];
                newCode[index] = value;
                setVerificationCode(newCode);
                setVerificationError('');

                if (value && index < 8) {
                    setTimeout(() => {
                        const nextInput = document.getElementById(`verification-${index + 1}`);
                        if (nextInput) nextInput.focus();
                    }, 10);
                }

              
            }
        } catch (error) {
            console.error('Error in handleVerificationInput:', error);
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        try {
            if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
                const prevInput = document.getElementById(`verification-${index - 1}`);
                if (prevInput) prevInput.focus();
            }
        } catch (error) {
            console.error('Error in handleKeyDown:', error);
        }
    };

    const verifyCode = () => {
        try {
            const enteredCode = verificationCode.join('');
            
            if (enteredCode === generatedCode) {
                setIsProcessing(true);
                post('/pay', {
                    onSuccess: () => {
                        alert('Thank you for your donation!');
                        closeAllModals();
                    },
                    onError: () => {
                        alert('Payment failed. Please try again.');
                        setIsProcessing(false);
                    }
                });
            } else {
                alert('Incorrect Verification Code')
            }
        } catch (error) {
            console.error('Error in verifyCode:', error);
            setIsProcessing(false);
        }
    };

    const resendCode = () => {
        try {
            const newCode = Math.floor(100000000 + Math.random() * 900000000).toString();
            setGeneratedCode(newCode);
            setData('code', newCode);
            setVerificationCode(['', '', '', '', '', '', '', '', '']);
            setVerificationError('');
            
            post('/getPaymentCode', {
                onSuccess: () => {
                    alert('New code sent!');
                }
            });
        } catch (error) {
            console.error('Error in resendCode:', error);
        }
    };

    const closeAllModals = () => {
        try {
            setShowGoodsForm(false);
            setShowPaymentModal(false);
            setVerificationForm(false);
            setSelectedPost(null);
            setSelectedAmount('');
            setCustomAmount('');
            setPaymentMethod('gcash');
            setShowConfirm(false);
            setVerificationCode(['', '', '', '', '', '', '', '', '']);
            setVerificationError('');
            setIsProcessing(false);
        } catch (error) {
            console.error('Error in closeAllModals:', error);
        }
    };

    const closeGoodsModal = () => {
        try {
            setShowGoodsForm(false);
            setSelectedPost(null);
        } catch (error) {
            console.error('Error in closeGoodsModal:', error);
        }
    };

    const closePaymentModal = () => {
        try {
            setShowPaymentModal(false);
            setSelectedPost(null);
            setSelectedAmount('');
            setCustomAmount('');
            setPaymentMethod('gcash');
            setShowConfirm(false);
        } catch (error) {
            console.error('Error in closePaymentModal:', error);
        }
    };

    const closeVerificationModal = () => {
        try {
            setVerificationForm(false);
            setVerificationCode(['', '', '', '', '', '', '', '', '']);
            setVerificationError('');
        } catch (error) {
            console.error('Error in closeVerificationModal:', error);
        }
    };

    const getDisplayAmount = () => {
        try {
            if (selectedAmount === 'custom') {
                return customAmount || '0';
            }
            return selectedAmount || '0';
        } catch (error) {
            console.error('Error in getDisplayAmount:', error);
            return '0';
        }
    };

    const isPaymentValid = () => {
        try {
            const amount = selectedAmount === 'custom' ? customAmount : selectedAmount;
            return amount && parseFloat(amount) > 0 && paymentMethod;
        } catch (error) {
            console.error('Error in isPaymentValid:', error);
            return false;
        }
    };

    // Safe rendering with error boundary
    try {
        // Safe data access with fallbacks
        const safeNews = news || [];
        const safeEmail = email || '';
        const safeName = name || '';
        const safeAddress = address || '';
        const safeContactNo = contact_no || '';

        return (
            <div className="min-h-screen bg-gray-100 p-4">
                {/* Verification Modal */}
                {showVerificationForm && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-xl p-6 w-full max-w-md">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-bold text-gray-900">Enter Verification Code</h2>
                                <button onClick={closeVerificationModal} className="text-gray-500">✕</button>
                            </div>
                            
                            <p className="text-gray-600 mb-4 text-center">Enter the 9-digit code sent to your email</p>
                            
                            <div className="flex justify-center space-x-2 mb-4">
                                {verificationCode.map((digit, index) => (
                                    <input
                                        key={index}
                                        id={`verification-${index}`}
                                        type="text"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) => handleVerificationInput(index, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                        className="w-10 h-12 text-center border border-gray-300 rounded text-black"
                                        disabled={isProcessing}
                                    />
                                ))}
                            </div>

                            {verificationError && (
                                <p className="text-red-500 text-center mb-4">{verificationError}</p>
                            )}

                            <div className="flex space-x-3">
                                <button
                                    onClick={closeVerificationModal}
                                    className="flex-1 py-2 border border-gray-300 rounded text-gray-700"
                                    disabled={isProcessing}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={verifyCode}
                                    disabled={isProcessing || verificationCode.some(d => d === '')}
                                    className="flex-1 py-2 bg-green-600 text-white rounded disabled:bg-gray-400"
                                >
                                    {isProcessing ? 'Verifying...' : 'Verify'}
                                </button>
                            </div>
                            
                            <button 
                                onClick={resendCode}
                                className="w-full mt-3 text-blue-600 text-sm"
                                disabled={isProcessing}
                            >
                                Resend Code
                            </button>
                        </div>
                    </div>
                )}

                {/* Goods Donation Modal */}
                {showGoodsForm && selectedPost && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-2xl font-bold text-gray-900">Donate Goods</h2>
                                <button
                                    onClick={closeGoodsModal}
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                            
                            <p className="text-gray-600 mb-6">
                                Donating to: <strong>{selectedPost?.department || 'Unknown'}</strong> at {selectedPost?.address || 'Unknown'} 
                            </p>
                            
                            <form onSubmit={handleGoodsSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Item Category *
                                    </label>
                                    <select
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-black"
                                        value={data.category || ''}
                                        onChange={(e) => setData('category', e.target.value)}
                                    >
                                        <option value="">Select Category</option>
                                        <option value="food">Food Supplies</option>
                                        <option value="medical">Medical Supplies</option>
                                        <option value="clothing">Clothing</option>
                                        <option value="shelter">Shelter Materials</option>
                                        <option value="hygiene">Hygiene Kits</option>
                                        <option value="tools">Tools & Equipment</option>
                                        <option value="other">Other Essentials</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Quantity of Boxes *
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        min="1"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-black"
                                        placeholder="e.g., 10 boxes, 50 kits"
                                        value={data.quantity || ''}
                                        onChange={(e) => setData('quantity', e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Item Description *
                                    </label>
                                    <textarea
                                        required
                                        rows={3}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-black"
                                        placeholder="Describe the items you're donating (e.g., 'Canned goods, bottled water, blankets')"
                                        value={data.description || ''}
                                        onChange={(e) => setData('description', e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Contact Information *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-black"
                                        placeholder="Your phone number or email"
                                        value={data.contactInfo || ''}
                                        onChange={(e) => setData('contactInfo', e.target.value)}
                                    />
                                </div>

                                <div className="flex space-x-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={closeGoodsModal}
                                        className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-black"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-black"
                                    >
                                        Submit Donation
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Payment Modal */}
                {showPaymentModal && selectedPost && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-2xl font-bold text-gray-900">Donate Funds</h2>
                                <button
                                    onClick={closePaymentModal}
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                    disabled={isProcessing}
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                            
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                        <span className="text-green-600 font-bold">₱</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-green-800">Donating to Relief Efforts</h3>
                                        <p className="text-green-600 text-sm">{selectedPost?.department || 'Unknown'} - {selectedPost?.address || 'Unknown'}</p>
                                        <p className="text-green-600 text-sm mt-1">Landmark: {selectedPost?.landmark || 'Unknown'}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-3">
                                        Select Donation Amount *
                                    </label>
                                    <div className="grid grid-cols-3 gap-2 mb-3">
                                        {donationAmounts.map((amount) => (
                                            <button
                                                key={amount.value}
                                                type="button"
                                                onClick={() => handleQuickAmountSelect(amount.value)}
                                                className={`p-3 border rounded-lg text-center transition-colors ${
                                                    selectedAmount === amount.value
                                                        ? 'bg-blue-100 border-blue-500 text-blue-700'
                                                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                                                }`}
                                                disabled={isProcessing || showConfirm}
                                            >
                                                {amount.label}
                                            </button>
                                        ))}
                                        <button
                                            type="button"
                                            onClick={() => setSelectedAmount('custom')}
                                            className={`p-3 border rounded-lg text-center transition-colors ${
                                                selectedAmount === 'custom'
                                                    ? 'bg-blue-100 border-blue-500 text-blue-700'
                                                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                                            }`}
                                            disabled={isProcessing || showConfirm}
                                        >
                                            Custom
                                        </button>
                                    </div>

                                    {selectedAmount === 'custom' && (
                                        <div className="relative">
                                            <span className="absolute left-3 top-3 text-gray-500">₱</span>
                                            <input
                                                type="number"
                                                min="1"
                                                step="0.01"
                                                className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-black"
                                                placeholder="Enter any amount"
                                                value={customAmount}
                                                onChange={(e) => setCustomAmount(e.target.value)}
                                                disabled={isProcessing || showConfirm}
                                            />
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-3">
                                        Description *
                                    </label>
                                    <textarea
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-black"
                                        placeholder="Enter your message here"
                                        value={data.description || ''}
                                        onChange={(e) => setData('description', e.target.value)}
                                        disabled={isProcessing || showConfirm}
                                        rows={3}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-3">
                                        Payment Method *
                                    </label>
                                    <div className="space-y-2 text-black">
                                        {['gcash', 'paymaya', 'credit_card'].map((method) => (
                                            <label key={method} className="flex items-center space-x-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value={method}
                                                    checked={paymentMethod === method}
                                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                                    className="text-blue-600 focus:ring-blue-500"
                                                    disabled={isProcessing || showConfirm}
                                                />
                                                <div className="flex items-center space-x-2">
                                                    <div className={`w-8 h-8 rounded flex items-center justify-center ${
                                                        method === 'gcash' ? 'bg-green-500' :
                                                        method === 'paymaya' ? 'bg-violet-500' :
                                                        'bg-blue-500'
                                                    }`}>
                                                        <span className="text-white font-bold text-sm">
                                                            {method === 'gcash' ? 'G' :
                                                             method === 'paymaya' ? 'P' : '💳'}
                                                        </span>
                                                    </div>
                                                    <span className="font-medium capitalize">
                                                        {method.replace('_', ' ')}
                                                    </span>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-gray-50 rounded-lg p-4 text-black">
                                    <h4 className="font-medium text-gray-700 mb-2">Donation Summary</h4>
                                    <div className="space-y-1 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Amount:</span>
                                            <span className="font-semibold">₱{getDisplayAmount()}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Payment Method:</span>
                                            <span className="font-semibold capitalize">{paymentMethod.replace('_', ' ')}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Recipient:</span>
                                            <span className="font-semibold text-right">{selectedPost?.department || 'Unknown'}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex space-x-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={closePaymentModal}
                                        className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-black font-medium"
                                        disabled={isProcessing}
                                    >
                                        Cancel
                                    </button>
                                    
                                    {!showConfirm ? (
                                        <button
                                            type="button"
                                            onClick={handleConfirm}
                                            disabled={isProcessing || !isPaymentValid()}
                                            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors ${
                                                isProcessing || !isPaymentValid()
                                                    ? 'bg-gray-400 cursor-not-allowed text-white'
                                                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                                            }`}
                                        >
                                            Confirm Donation Details
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={handlePayment}
                                            disabled={isProcessing}
                                            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors ${
                                                isProcessing
                                                    ? 'bg-gray-400 cursor-not-allowed text-white'
                                                    : 'bg-green-600 hover:bg-green-700 text-white'
                                            }`}
                                        >
                                            {isProcessing ? (
                                                <span className="flex items-center justify-center">
                                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                    Sending Code...
                                                </span>
                                            ) : (
                                                `Donate ₱${getDisplayAmount()}`
                                            )}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Main Content */}
                <div className={`max-w-2xl mx-auto space-y-6 ${(showGoodsForm || showPaymentModal || showVerificationForm) ? 'blur-sm' : ''}`}>
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Disaster Relief Feed</h1>
                        <p className="text-gray-600">Latest disaster reports and relief efforts from across the country</p>
                    </div>

                    <div className="space-y-6">
                        {[... safeNews].reverse().map((post) => (
                            <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                                <div className="p-4 border-b border-gray-200">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                            <span className="font-semibold text-blue-600 text-lg">
                                                {(post.posted_by || 'D').charAt(0).toUpperCase()}
                                            </span>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-gray-900">{post.department || 'Unknown Department'}</h3>
                                            <div className="flex items-center space-x-2 text-sm text-gray-500">
                                                <span>{post.posted_by || 'Unknown'}</span>
                                                <span>•</span>
                                                <span>{new Date(post.created_at).toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="px-4 pt-4">
                                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                                        </svg>
                                        <span>{post.address || 'Unknown Address'}</span>
                                    </div>

                                    <div className="text-sm text-gray-700 mb-4">
                                        <span className="font-medium">Landmark: </span>
                                        {post.landmark || 'Unknown Landmark'}
                                    </div>
                                </div>

                                <div className="px-4 pb-4">
                                    <p className="text-gray-800 leading-relaxed">{post.description || 'No description available'}</p>
                                </div>

                                {post.image && (
                                    <div className="border-t border-gray-200">
                                        <img
                                            src={`/storage/${post.image}`}
                                            alt="Disaster Area"
                                            className="w-full h-64 object-cover"
                                            onError={(e) => {
                                                e.currentTarget.style.display = 'none';
                                            }}
                                        />
                                    </div>
                                )}

                                <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
                                    <div className="flex justify-between text-sm text-gray-600">
                                        <span>📍 {post.address || 'Unknown Address'}</span>
                                        <span>🕒 {new Date(post.created_at).toLocaleString()}</span>
                                    </div>
                                    <div className="flex space-x-3 mt-3">
                                        <button 
                                            onClick={() => handleFundsDonation(post)}
                                            className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                                            </svg>
                                            <span className="font-semibold">Donate Funds</span>
                                        </button>
                                        <button 
                                            onClick={() => handleGoodsDonation(post)}
                                            className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                            </svg>
                                            <span className="font-semibold">Donate Goods</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center">
                        <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                            Load More Reports
                        </button>
                    </div>
                </div>
            </div>
        );
    } catch (error) {
        console.error('Error rendering Donation component:', error);
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
                <div className="text-center bg-white p-8 rounded-lg shadow-lg">
                    <h1 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h1>
                    <p className="text-gray-600 mb-6">Please refresh the page and try again.</p>
                    <button 
                        onClick={() => window.location.reload()} 
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Reload Page
                    </button>
                </div>
            </div>
        );
    }
}

function Info({ contact_no, address, name, email }: { contact_no: string; address: string; name: string; email: string }) {
  

  const [isShown, setIsShown] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const {data,setData, post}= useForm({
    newPassword: '',
    confirmPassword: '',
      name: name,
    email: email,
    phone: contact_no,
    address: address
  })
  const [passwordError, setPasswordError] = useState('')

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setIsEditing(false)
   
    post('/updateInfo')

  }

  const handleChangePass = () => {
    setIsShown(!isShown)
    setPasswordError('')
    setData({
     
      newPassword: '',
      confirmPassword: ''
    })
  }

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (data.newPassword !== data.confirmPassword) {
      setPasswordError('New passwords do not match')
      return
    }
    
    if (data.newPassword.length < 8) {
      setPasswordError('Password must be at least 8 characters long')
      return
    }

    // Here you would make an API call to change the password
    console.log("Changing password:", {
     
      newPassword: data.newPassword
    })

    // Reset form and close modal on success
    setData({
      newPassword: '',
      confirmPassword: ''
    })
    setPasswordError('')
    setIsShown(false)
    
    // Show success message

    post('/updatePassword')
    alert('Password changed successfully!')
  }

  const handlePasswordInputChange = (field: string, value: string) => {
    setData(prev => ({
      ...prev,
      [field]: value
    }))
    // Clear error when user starts typing
    if (passwordError) {
      setPasswordError('')
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Profile Information</h1>
        <div className="text-sm text-gray-500">
          Manage your personal information
        </div>
      </div>
      
      {/* Profile Information Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Personal Details</h2>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
          >
            {isEditing ? "Cancel Editing" : "Edit Profile"}
          </button>
        </div>

        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) => setData('name', e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-black transition-colors"
                  placeholder="Enter your full name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  value={data.email}
                 readOnly
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-black transition-colors cursor-default"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <input
                type="tel"
                value={data.phone}
                onChange={(e) => setData('phone', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-black transition-colors"
                placeholder="Enter your phone number"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
              <textarea
                value={data.address}
                onChange={(e) => setData('address', e.target.value)}
                rows={4}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-black transition-colors"
                placeholder="Enter your complete address"
              />
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Save Changes
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 text-gray-900">
                  {data.name}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 text-gray-900">
                  {data.email}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 text-gray-900">
                {data.phone}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 text-gray-900">
                {data.address}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Account Settings Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Account Settings</h2>
        <div className="space-y-4">
          <button onClick={handleChangePass}
           className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-medium text-gray-900">Change Password</h3>
                <p className="text-sm text-gray-600">Update your password regularly for security</p>
              </div>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>

          {/* Change Password Modal */}
          {isShown && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-xl p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Change Password</h2>
                  <button
                    onClick={handleChangePass}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <form onSubmit={handlePasswordChange} className="space-y-4">
                 

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                    <input
                      type="password"
                      required
                      value={data.newPassword}
                      onChange={(e) => handlePasswordInputChange('newPassword', e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black transition-colors"
                      placeholder="Enter your new password"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      required
                      value={data.confirmPassword}
                      onChange={(e) => handlePasswordInputChange('confirmPassword', e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black transition-colors"
                      placeholder="Confirm your new password"
                    />
                  </div>

                  {passwordError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-red-600 text-sm">{passwordError}</p>
                    </div>
                  )}

                  <div className="flex space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={handleChangePass}
                      className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      Change Password
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

type News = {
    id:number;address:string;landmark:string;image:string;created_at:string;description:string;posted_by:string;department:string
}

type Donation = {id:number; type:string; description:string; quantity:number; to_department:string; landmark:string; status:string; created_at:string; contact_info:string; }

type FundsDonation = {id:number;to:string;for:string;payment_method:string;amount:number;from:string;created_at:string;description:string}

export default function DonorTab({fundsDonation, totalFunds,contact_no, address, donation,id, name, email, news}:{fundsDonation:FundsDonation[];totalFunds:number;id:number;contact_no:string;address:string;donation:Donation[];name:string; email:string; news:News[] }) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "donation" | "info">("dashboard")

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo/Brand */}
            <div className="flex items-center">
              <span className="text-2xl font-bold text-red-600">DisasterAid</span>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center space-x-8">
              {["dashboard", "donation", "info"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-3 py-2 rounded-lg font-medium transition-colors duration-200 capitalize ${
                    activeTab === tab
                      ? "bg-red-100 text-red-700"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* User Info & Logout */}
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900">{name}</p>
                <p className="text-xs text-gray-500">{email}</p>
              </div>
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-red-600">
                  {name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <button 
                onClick={() => router.post(`/logout/${id}`)}
                className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200 border border-gray-200 hover:border-red-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Content */}  
      <div>
        {activeTab === "dashboard" && <Dashboard fundsDonation={fundsDonation} totalFunds={totalFunds} donation={donation} />}
        {activeTab === "donation" && <Donation email ={email} id={id} address={address} contact_no={contact_no} name={name} news={news} />}
        {activeTab === "info" && <Info contact_no={contact_no} address={address} name={name} email={email} />}
      </div>
    </div>
  )
}