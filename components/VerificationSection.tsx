
import React, { useState, useEffect } from 'react';
import { ViewType } from '../App';

const VALID_CODES = [
  "A9F3K7Q2", "4ZP8R6M1", "T5E9X2L7", "8KQ3A6RZ", "M7P4L9E2", "Q2R5A9Z8", "6E3T7KXP", "P9Z4R6A2",
  "X5K2M8E7", "R7Q9P3A6", "4E6ZK2T9", "A8P5R7X3", "9Q2E6K7M", "T3R8ZP4A", "6M7A9QEP", "K4X2P8R6",
  "Z9E7TQ3A", "P6A5K9R2", "7XQ4Z8E3", "M2P9A6KT", "R8Z7E3Q5", "A6K4P9X2", "5QZ3R7M8", "E9A2P6KT",
  "X8R5Z4A7", "7P3QK6E9", "2A9M8R5Z", "K6T7Q4P3", "9E5X2A8R", "Z7R6M4QP", "A3K8P9E6", "Q5T7R2X9",
  "8Z6A4PQM", "R2E9K5T7", "P8Q6X3Z4", "9A7R2K5E", "T6ZQ4P8M", "X3P5R9A7", "K9E2T6Z4", "5R7Q8A3M",
  "E6P9K2TX", "Z4A8R7Q6", "P2M5T9EK", "7KQ3R6A9", "8X9P4Z2E", "A5R6TQ8P", "3ZK7E9A2", "M9P6R8Q5"
];

interface VerificationSectionProps {
  onNavigate: (view: ViewType) => void;
}

const VerificationSection: React.FC<VerificationSectionProps> = ({ onNavigate }) => {
  const [code, setCode] = useState('');
  const [email, setEmail] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [captchaChallenge, setCaptchaChallenge] = useState({ a: 2, b: 3 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<'none' | 'genuine' | 'fake'>('none');

  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    setCaptchaChallenge({
      a: Math.floor(Math.random() * 9),
      b: Math.floor(Math.random() * 9)
    });
    setCaptchaAnswer('');
  };

  const handleTabClick = (tab: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (tab === 'Distributor verification') {
      onNavigate('distributor-verification');
    } else if (tab === 'Is legit Hilma Biocare?') {
      onNavigate('legit-check');
    }
  };

  const isFormFilled = code.trim().length === 8 && email.trim().length > 0 && captchaAnswer.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormFilled) return;

    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      const isValid = VALID_CODES.includes(code.trim().toUpperCase());
      setResult(isValid ? 'genuine' : 'fake');
    }, 1500);
  };

  const handleReset = () => {
    setCode('');
    setEmail('');
    setCaptchaAnswer('');
    setResult('none');
    generateCaptcha();
  };

  if (result !== 'none') {
    return (
      <section className="py-20 bg-white min-h-[600px]">
        <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-8 ${result === 'genuine' ? 'bg-green-100' : 'bg-red-100'}`}>
             {result === 'genuine' ? (
                <svg className="w-12 h-12 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
             ) : (
                <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
             )}
          </div>
          <h2 className={`text-4xl font-bold font-mont mb-4 uppercase tracking-widest ${result === 'genuine' ? 'text-green-600' : 'text-red-600'}`}>
            {result === 'genuine' ? 'GENUINE PRODUCT' : 'NON-GENUINE PRODUCT'}
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-md">
            {result === 'genuine' 
              ? "This verification code is valid. You have an authentic Hilma Biocare product." 
              : "This verification code was not found in our database. Please double check the code or contact support if you believe this is an error."}
          </p>
          <button 
            onClick={handleReset}
            className="px-10 py-4 bg-[#00d1ff] text-white rounded-full font-bold uppercase tracking-widest hover:bg-[#00c0eb] transition-all"
          >
            VERIFY ANOTHER CODE
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-24 bg-white min-h-screen">
      <div className="container mx-auto px-4">
        {/* Main Title */}
        <div className="text-center mb-10">
          <h1 className="text-[40px] md:text-[68px] font-bold font-mont text-[#333] mb-12 tracking-tight">
            Product verification
          </h1>

          {/* Nav Pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <button className="px-8 py-2.5 rounded-full border border-[#00d1ff] text-[#00d1ff] text-[13px] font-bold bg-white">
              Product verification
            </button>
            <button 
              onClick={handleTabClick('Distributor verification')}
              className="px-8 py-2.5 rounded-full border border-gray-200 text-[#777] text-[13px] font-bold bg-white hover:border-gray-300 transition-colors"
            >
              Distributor verification
            </button>
            <button 
              onClick={handleTabClick('Is legit Hilma Biocare?')}
              className="px-8 py-2.5 rounded-full border border-gray-200 text-[#777] text-[13px] font-bold bg-white hover:border-gray-300 transition-colors"
            >
              Is legit Hilma Biocare?
            </button>
          </div>

          {/* Instructions */}
          <div className="max-w-3xl mx-auto space-y-1 mb-10">
            <p className="text-[#777] text-[17px] font-light leading-relaxed">
              Here you can verify the authenticity of the company's product.
            </p>
            <p className="text-[#777] text-[17px] font-light leading-relaxed">
              Please, remove scratch off the coating and enter the
            </p>
            <p className="text-[#777] text-[17px] font-light leading-relaxed">
              Verification Code here:
            </p>
          </div>

          {/* Note */}
          <p className="text-[#333] text-[13px] font-bold italic mb-12">
            *Dear customers! Please, do not misspell “0” and “O”, “1” and “I”.
          </p>
        </div>

        {/* Verification Form Card */}
        <div className="max-w-[580px] mx-auto bg-white rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] p-10 md:p-14 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Field: Code */}
            <div className="space-y-3">
              <label className="block text-[11px] font-bold text-[#333] tracking-[0.1em] uppercase">
                CODE ON THE PACKAGE:
              </label>
              <input
                type="text"
                placeholder="YYYYYYYY"
                maxLength={8}
                value={code}
                onChange={(e) => {
                  const val = e.target.value.toUpperCase();
                  if (/^[A-Z0-9]*$/.test(val)) {
                    setCode(val);
                  }
                }}
                className="w-full h-16 px-6 bg-[#f4f6f8] border border-transparent rounded-2xl focus:outline-none focus:border-[#00d1ff] focus:bg-white transition-all text-xl font-mono tracking-[0.2em] placeholder-gray-400"
              />
            </div>

            {/* Field: Email */}
            <div className="space-y-3">
              <label className="block text-[11px] font-bold text-[#333] tracking-[0.1em] uppercase">
                YOUR E-MAIL:
              </label>
              <input
                type="email"
                placeholder="mymail@site.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-16 px-6 bg-[#f4f6f8] border border-transparent rounded-2xl focus:outline-none focus:border-[#00d1ff] focus:bg-white transition-all text-lg placeholder-gray-400 font-light"
              />
            </div>

            {/* Field: Captcha */}
            <div className="space-y-3">
              <label className="block text-[11px] font-bold text-[#333] tracking-[0.1em] uppercase">
                ARE YOU A ROBOT?
              </label>
              <div className="flex gap-4">
                <div className="flex items-center justify-center h-16 w-[120px] bg-[#f4f6f8] rounded-2xl text-[19px] font-bold text-[#333]">
                  {captchaChallenge.a} + {captchaChallenge.b} =
                </div>
                <input
                  type="text"
                  placeholder="?"
                  value={captchaAnswer}
                  onChange={(e) => setCaptchaAnswer(e.target.value)}
                  className="flex-1 h-16 px-6 bg-[#f4f6f8] border border-transparent rounded-2xl focus:outline-none focus:border-[#00d1ff] focus:bg-white transition-all text-xl font-bold placeholder-gray-400"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!isFormFilled || isSubmitting}
              className={`w-full h-16 rounded-full font-bold text-[13px] uppercase tracking-[0.15em] flex items-center justify-center space-x-3 transition-all duration-300 ${
                isFormFilled && !isSubmitting
                  ? 'bg-[#00d1ff] text-white shadow-[0_15px_30px_rgba(0,209,255,0.25)] hover:shadow-[0_20px_40px_rgba(0,209,255,0.35)] hover:-translate-y-0.5'
                  : 'bg-[#eeeeee] text-[#b0b0b0] cursor-not-allowed shadow-none'
              }`}
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>SENDING DATA...</span>
                </div>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>START VERIFICATION</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default VerificationSection;
