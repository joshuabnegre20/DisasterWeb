import { useState, useRef, useEffect } from 'react';
import { useForm } from '@inertiajs/react';

export default function ForgotPassword() {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [countdown, setCountdown] = useState(0);
    const [enteredCode, setEnteredCode] = useState(['', '', '', '', '', '', '', '', '']);
    const [generatedCode, setGeneratedCode] = useState('');
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    
    const { data, setData, post, processing } = useForm({
        email: '',
        code: '',
        verification_code: '',
        password: '',
        password_confirmation: ''
    });

    // Initialize refs
    useEffect(() => {
        inputRefs.current = inputRefs.current.slice(0, 9);
    }, []);

    // Generate random 9-digit code
    const generateVerificationCode = () => {
        const code = Math.floor(100000000 + Math.random() * 900000000).toString();
        setGeneratedCode(code);
        setData('verification_code', code);
        return code;
    };

    // Handle email submission
    const handleEmailSubmit = () => {
        const code = generateVerificationCode();
        setData('email', email);
        
        post('/code-verification', {
            onSuccess: () => {
                setStep(2);
                setCountdown(300);
                setTimeout(() => inputRefs.current[0]?.focus(), 100);
            }
        });
    };

    // Step 2: Code Verification with visible input boxes
    const CodeVerificationStep = () => {
        const handleCodeInputChange = (index: number, value: string) => {
            // Only allow numbers
            if (!/^\d?$/.test(value)) return;
            
            const newCode = [...enteredCode];
            newCode[index] = value;
            setEnteredCode(newCode);

            // Update form data with the full code
            const fullCode = newCode.join('');
            setData('code', fullCode);

            // Auto-focus next input
            if (value && index < 8) {
                inputRefs.current[index + 1]?.focus();
            }

            // Auto-submit when all digits are entered
            if (fullCode.length === 9) {
                handleVerifyCode();
            }
        };

        const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Backspace') {
                if (!enteredCode[index] && index > 0) {
                    // Move to previous input if current is empty
                    inputRefs.current[index - 1]?.focus();
                } else if (enteredCode[index]) {
                    // Clear current input
                    const newCode = [...enteredCode];
                    newCode[index] = '';
                    setEnteredCode(newCode);
                }
            }
        };

        const handleVerifyCode = () => {
            post('/verify-code', {
                onSuccess: () => {
                    setStep(3);
                }
            });
        };

        return (
            <div className="mt-8 space-y-6 bg-white p-8 rounded-xl shadow-lg border border-gray-200">
                <div className="text-center">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Enter Verification Code
                    </h3>
                    <p className="text-sm text-gray-600 mb-6">
                        We sent a 9-digit code to your email
                    </p>
                    
                    {/* Code Input Boxes - IMPROVED STYLING */}
                    <div className="flex justify-center gap-3 mb-6">
                        {enteredCode.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => {
                                    inputRefs.current[index] = el;
                                }}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                className="w-14 h-14 text-center text-2xl font-bold 
                                         border-2 border-gray-400 rounded-lg 
                                         focus:border-blue-500 focus:ring-4 focus:ring-blue-200 
                                         outline-none transition-all duration-200
                                         bg-white text-gray-900 shadow-sm"
                                value={digit}
                                onChange={(e) => handleCodeInputChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                onFocus={(e) => e.target.select()}
                                disabled={processing}
                            />
                        ))}
                    </div>

                    {/* Debug Info */}
                    <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                        <p className="text-xs text-yellow-800">
                            <strong>Debug Info:</strong><br />
                            Entered code: <strong className="text-green-600">{enteredCode.join('')}</strong><br />
                            Generated code: <strong className="text-blue-600">{generatedCode}</strong><br />
                            Form code: <strong className="text-purple-600">{data.code}</strong>
                        </p>
                    </div>

                    {/* Countdown */}
                    <div className="text-center mt-4">
                        <p className="text-sm text-gray-600">
                            Code expires in: <span className="font-semibold text-red-600">
                                {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')}
                            </span>
                        </p>
                    </div>
                </div>

                <div className="text-center space-y-4">
                    <button
                        type="button"
                        onClick={handleVerifyCode}
                        disabled={processing || enteredCode.join('').length !== 9}
                        className={`w-full py-3 rounded-lg transition-colors font-medium ${
                            processing || enteredCode.join('').length !== 9
                                ? 'bg-gray-400 cursor-not-allowed text-white'
                                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
                        }`}
                    >
                        {processing ? 'Verifying...' : 'Verify Code'}
                    </button>
                    
                    <div className="flex justify-center gap-4">
                        <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="text-blue-600 hover:text-blue-500 text-sm font-medium"
                        >
                            Back to Email
                        </button>

                        {/* Resend Code */}
                        <button
                            type="button"
                            onClick={() => {
                                const newCode = generateVerificationCode();
                                setData('email', email);
                                post('/forgot-password', {
                                    onSuccess: () => {
                                        setEnteredCode(['', '', '', '', '', '', '', '', '']);
                                        setCountdown(300);
                                        setTimeout(() => inputRefs.current[0]?.focus(), 100);
                                    }
                                });
                            }}
                            disabled={countdown > 240 || processing}
                            className={`text-sm font-medium ${
                                countdown > 240 || processing
                                    ? 'text-gray-400 cursor-not-allowed'
                                    : 'text-green-600 hover:text-green-500'
                            }`}
                        >
                            Resend Code
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    // Step 3: Password Reset Form
    const PasswordResetStep = () => {
        const { data: passwordData, setData: setPasswordData, post: postPassword, processing: passwordProcessing } = useForm({
            password: '',
            password_confirmation: '',
            email: email,
            code: data.code
        });

        const handlePasswordReset = (e: React.FormEvent) => {
            e.preventDefault();
            postPassword('/reset-password')
          window.location.href = '/'  
        };

        return (
            <form onSubmit={handlePasswordReset} className="mt-8 space-y-6 bg-white p-8 rounded-xl shadow-lg border border-gray-200">
                <div className="text-center mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <p className="text-green-600 font-medium">Code Verified!</p>
                </div>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            New Password
                        </label>
                        <input
                            type="password"
                            required
                            className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900"
                            placeholder="Enter new password"
                            value={passwordData.password}
                            onChange={(e) => setPasswordData('password', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            required
                            className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900"
                            placeholder="Confirm new password"
                            value={passwordData.password_confirmation}
                            onChange={(e) => setPasswordData('password_confirmation', e.target.value)}
                        />
                    </div>
                </div>
                
                <button 
                    type="submit"
                    disabled={passwordProcessing}
                    className={`w-full py-3 rounded-lg transition-colors font-medium ${
                        passwordProcessing
                            ? 'bg-gray-400 cursor-not-allowed text-white'
                            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
                    }`}
                >
                    {passwordProcessing ? 'Resetting Password...' : 'Reset Password'}
                </button>
            </form>
        );
    };

    return (
        <div className="flex items-center justify-center min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900">
                        {step === 1 && 'Reset Password'}
                        {step === 2 && 'Enter Verification Code'}
                        {step === 3 && 'Create New Password'}
                    </h2>
                </div>

                {/* Step 1: Email Input */}
                {step === 1 && (
                    <div className="mt-8 space-y-6 bg-white p-8 rounded-xl shadow-lg border border-gray-200">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email address
                            </label>
                            <input
                                type="email"
                                required
                                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900"
                                placeholder="your@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <button
                            onClick={handleEmailSubmit}
                            disabled={processing}
                            className={`w-full py-3 rounded-lg transition-colors font-medium ${
                                processing
                                    ? 'bg-gray-400 cursor-not-allowed text-white'
                                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
                            }`}
                        >
                            {processing ? 'Sending Code...' : 'Send Verification Code'}
                        </button>
                    </div>
                )}

                {/* Step 2: Code Verification */}
                {step === 2 && <CodeVerificationStep />}

                {/* Step 3: Password Reset */}
                {step === 3 && <PasswordResetStep />}
            </div>
        </div>
    );
}