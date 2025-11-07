import { BrowserRouter as Router, Routes, Link, Route } from 'react-router-dom';
import { useForm , router} from '@inertiajs/react';
import { useEffect, useRef, useState,  } from 'react';

// Shared Layout Component
function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Navigation */}
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <Link to="/" className="text-2xl font-bold text-blue-600">DisasterAid</Link>
                        </div>
                        <div className="flex space-x-8">
                            <Link to="/help" className="text-gray-700 hover:text-blue-600 transition-colors">Help</Link>
                            <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors">About</Link>
                            <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</Link>
                        </div>
                        <div className="flex space-x-4">
                            <Link 
                                to="/log" 
                                className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
                            >
                                Login
                            </Link>
                            <Link 
                                to="/signup" 
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Page Content */}
            {children}

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p>&copy; 2024 DisasterAid Relief System. All rights reserved.</p>
                </div>
            </footer>
        </div>
    )
}

function Home() {
    return (
        <>
            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                        Disaster Aid Relief System
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                        Streamline disaster relief operations with real-time tracking, efficient distribution, 
                        and transparent donation management
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link 
                            to="/signup"
                            className="px-8 py-3 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
                        >
                            Get Started
                        </Link>
                        <button className="px-8 py-3 border-2 border-gray-300 text-gray-700 text-lg font-semibold rounded-lg hover:border-blue-400 hover:text-blue-600 transition-colors">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>

            {/* How It Works Section */}
            <div className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Our comprehensive platform helps coordinate relief efforts efficiently
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Real-time Tracking</h3>
                            <p className="text-gray-600">Monitor relief operations and resource distribution in real-time</p>
                        </div>

                        {/* Feature 2 */}
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Efficient Distribution</h3>
                            <p className="text-gray-600">Optimize resource allocation and distribution to affected areas</p>
                        </div>

                        {/* Feature 3 */}
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Transparent Management</h3>
                            <p className="text-gray-600">Ensure complete transparency in donation tracking and utilization</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

type News = {id:number;address:string;landmark:string;image:string;created_at:string;description:string;posted_by:string;department:string}

function Help({news}: {news:News[]}){
   
   
 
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
        {[... news].reverse().map((post) => (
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


function Contact(){
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h1>
                <div className="space-y-6">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 mb-3">Get in Touch</h2>
                        <p className="text-gray-600">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 mb-3">Emergency Contact</h2>
                        <p className="text-gray-600">For urgent matters, please call our emergency hotline.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

function About(){
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">About DisasterAid</h1>
                <div className="space-y-6">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 mb-3">Our Mission</h2>
                        <p className="text-gray-600">DisasterAid is dedicated to streamlining disaster relief operations and making aid distribution more efficient and transparent.</p>
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 mb-3">Our Team</h2>
                        <p className="text-gray-600">We are a team of dedicated professionals committed to making a difference in disaster response and recovery.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}











function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: ''
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(data.password.length>=8){
 post('/login');
        }else{

       alert('Password must be greater than or equal 8  characters')}
    };

    return (
        <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900">Welcome back</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Sign in to your DisasterAid account
                    </p>
                </div>

                <form className="mt-8 space-y-6 bg-white p-8 rounded-xl shadow-lg border border-gray-200" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                                placeholder="your@email.com"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                            />
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                                placeholder="••••••••"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                            />
                            {errors.password && (
                                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={processing}
                            className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white transition-colors duration-200 ${
                                processing 
                                    ? 'bg-gray-400 cursor-not-allowed' 
                                    : 'bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                            }`}
                        >
                            {processing ? (
                                <span className="flex items-center">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Signing in...
                                </span>
                            ) : (
                                'Sign in'
                            )}
                        </button>
                    </div>

                    <div className="text-center">
                        <p className="text-sm text-gray-600">
                            Don't have an account?{' '}
                           
                            <Link 
                                to="/signup" 
                                className="font-medium text-blue-600 hover:text-blue-500 transition-colors duration-200"
                            >
                                Sign up
                            </Link>
                        </p>
                         <a onClick={() => router.get('/forgot')}
                          className="font-medium text-blue-600 hover:text-blue-500 transition-colors duration-200 cursor-pointer">
                            Forgot Password?
                         </a>
                    </div>
                </form>
            </div>
        </div>
    )
}





function Signup() {
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: 'donor',
    region: '',
    province: '',
    municipality: '',
    landmark: '',
    contact_no: ''
  });

  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('');

  // Regions and provinces
  const philippineRegions = {
    'Luzon': {
      'Metro Manila': [
        'Manila', 'Quezon City', 'Caloocan', 'Las Piñas', 'Makati', 'Malabon',
        'Mandaluyong', 'Marikina', 'Muntinlupa', 'Navotas', 'Parañaque', 'Pasay',
        'Pasig', 'Pateros', 'San Juan', 'Taguig', 'Valenzuela'
      ],
      'CALABARZON': ['Cavite', 'Laguna', 'Batangas', 'Rizal', 'Quezon'],
      'Central Luzon': ['Aurora', 'Bataan', 'Bulacan', 'Nueva Ecija', 'Pampanga', 'Tarlac', 'Zambales'],
      'Ilocos Region': ['Ilocos Norte', 'Ilocos Sur', 'La Union', 'Pangasinan'],
      'Cagayan Valley': ['Batanes', 'Cagayan', 'Isabela', 'Nueva Vizcaya', 'Quirino'],
      'Bicol Region': ['Albay', 'Camarines Norte', 'Camarines Sur', 'Catanduanes', 'Masbate', 'Sorsogon'],
      'Cordillera': ['Abra', 'Apayao', 'Benguet', 'Ifugao', 'Kalinga', 'Mountain Province'],
      'MIMAROPA': ['Marinduque', 'Occidental Mindoro', 'Oriental Mindoro', 'Palawan', 'Romblon']
    },
    'Visayas': {
      'Western Visayas': ['Aklan', 'Antique', 'Capiz', 'Guimaras', 'Iloilo', 'Negros Occidental'],
      'Central Visayas': ['Bohol', 'Cebu', 'Negros Oriental', 'Siquijor'],
      'Eastern Visayas': ['Biliran', 'Eastern Samar', 'Leyte', 'Northern Samar', 'Samar', 'Southern Leyte']
    },
    'Mindanao': {
      'Davao Region': ['Davao de Oro', 'Davao del Norte', 'Davao del Sur', 'Davao Occidental', 'Davao Oriental'],
      'Northern Mindanao': ['Bukidnon', 'Camiguin', 'Lanao del Norte', 'Misamis Occidental', 'Misamis Oriental'],
      'SOCCSKSARGEN': ['Cotabato', 'Sarangani', 'South Cotabato', 'Sultan Kudarat'],
      'Caraga': ['Agusan del Norte', 'Agusan del Sur', 'Dinagat Islands', 'Surigao del Norte', 'Surigao del Sur'],
      'Zamboanga Peninsula': ['Zamboanga del Norte', 'Zamboanga del Sur', 'Zamboanga Sibugay'],
      'Bangsamoro': ['Basilan', 'Lanao del Sur', 'Maguindanao', 'Sulu', 'Tawi-Tawi']
    }
  };

  // Municipalities (partial sample list)
 const municipalities = {
  'Manila': ['Binondo', 'Ermita', 'Intramuros', 'Malate', 'Paco', 'Pandacan', 'Port Area', 'Quiapo'],
  'Quezon City': ['Alicia', 'Amihan', 'Apolonio Samson', 'Baesa', 'Bagbag', 'Batasan Hills'],
  'Cavite': ['Bacoor', 'Imus', 'Dasmarinas', 'General Trias', 'Trece Martires', 'Tanza'],
  'Batangas': ['Batangas City', 'Lipa City', 'Tanauan City'],
  'Laguna': ['Calamba', 'Los Baños', 'San Pablo'],
  'Cebu': ['Cebu City', 'Lapu-Lapu City', 'Mandaue City', 'Talisay City', 'Danao City'],
  'Davao del Sur': ['Davao City', 'Digos City', 'Bansalan', 'Hagonoy', 'Kiblawan'],
  'Bohol': ['Trinidad', 'Talibon', 'Ubay', 'San Miguel', 'Carmen', 'Buenavista', 'Getafe', 'Inabanga', 'Tubigon', 'Clarin', 'Sagbayan', 'Danao', 'Alicia']
};


  const handleRegionChange = (region: string) => {
    setSelectedRegion(region);
    setSelectedProvince('');
    // set Inertia form fields
    setData({
      ...data,
      region: region,
      province: '',
      municipality: '',
      landmark: ''
    });
  };

  const handleProvinceChange = (province: string) => {
    setSelectedProvince(province);
    // province field must match municipalities keys (we flatten provinces when rendering)
    setData({
      ...data,
      province: province,
      municipality: '',
      landmark: ''
    });
  };

  const handleMunicipalityChange = (municipality: string) => {
    setData('municipality', municipality);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if(data.password.length <=8 && data.contact_no.length==11){
      alert('Password must be 8 characters or long ')
      return;

    }
    if(data.contact_no.length !==11){
      alert('Contact number must be 11 digits')
      return
    }
post('/register');
    
  setData({
      ...data,
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    region: '',
    province: '',
    municipality: '',
    landmark: '',
    contact_no: ''
    });

    alert('Welcome to Mobile Legends')

  };

  return (
    <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">Create your account</h2>
          <p className="mt-2 text-sm text-gray-600">Join DisasterAid and make a difference</p>
        </div>

        <form className="mt-8 space-y-6 bg-white p-8 rounded-xl shadow-lg border border-gray-200" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
              <input
                type="text"
                required
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="John Doe"
                value={data.name}
                onChange={(e) => setData('name', e.target.value)}
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
              <input
                type="email"
                required
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="your@email.com"
                value={data.email}
                onChange={(e) => setData('email', e.target.value)}
              />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
            </div>

            {/* Region Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Region *</label>
              <select
                required
                value={data.region}
                onChange={(e) => handleRegionChange(e.target.value)}
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-black"
              >
                <option value="">Select Region</option>
                {Object.keys(philippineRegions).map(region => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>

            {/* Province Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Province/City *</label>
              <select
                required
                disabled={!selectedRegion}
                value={data.province}
                onChange={(e) => handleProvinceChange(e.target.value)}
                className={`w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-black ${
                  !selectedRegion ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              >
                <option value="">Select Province/City</option>
                {selectedRegion &&
                  // flatten the grouped provinces so we get a simple list of province names
                  Object.values(philippineRegions[selectedRegion as keyof typeof philippineRegions]).flat().map((province: string) => (
                    <option key={province} value={province}>{province}</option>
                  ))
                }
              </select>
            </div>

            {/* Municipality Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Municipality/City *</label>
              <select
                required
                disabled={!selectedProvince}
                value={data.municipality}
                onChange={(e) => handleMunicipalityChange(e.target.value)}
                className={`w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-black ${
                  !selectedProvince ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              >
                <option value="">Select Municipality/City</option>
                {selectedProvince && municipalities[selectedProvince as keyof typeof municipalities]
                  ? municipalities[selectedProvince as keyof typeof municipalities].map((m: string) => (
                      <option key={m} value={m}>{m}</option>
                    ))
                  : <option disabled>No municipalities available</option>
                }
              </select>
            </div>

            {/* Landmark & Contact */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Landmark/Street Address *</label>
              <input
                type="text"
                required
                placeholder="e.g., Near City Hall, Main Street..."
                value={data.landmark}
                onChange={(e) => setData('landmark', e.target.value)}
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
              />
              <label className="block text-sm font-medium text-gray-700 mb-1 mt-3">Contact Number *</label>
              <input
                type="text"
                required
                placeholder="e.g., 09123123123"
                value={data.contact_no}
                onChange={(e) => setData('contact_no', e.target.value)}
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
              />
            </div>

            {/* Passwords */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={data.password}
                onChange={(e) => setData('password', e.target.value)}
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={data.password_confirmation}
                onChange={(e) => setData('password_confirmation', e.target.value)}
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={processing}
              className={`w-full py-3 px-4 text-sm font-medium rounded-lg text-white ${
                processing
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
              }`}
            >
              {processing ? 'Creating account...' : 'Create account'}
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/log" className="font-medium text-blue-600 hover:text-blue-500">
                Sign in
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}



export default function WelcomeTab( {news}: {news:News[]}) {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Layout><Home /></Layout>} />
                <Route path="/signup" element={<Layout><Signup /></Layout>} />
                <Route path="/log" element={<Layout><Login /></Layout>} />
                <Route path="/help" element={<Layout><Help news = {news} /></Layout>} />
                <Route path="/about" element={<Layout><About /></Layout>} />
                <Route path="/contact" element={<Layout><Contact /></Layout>} />
              
            </Routes>
        </Router>
    )
}