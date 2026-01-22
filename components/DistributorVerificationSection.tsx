
import React, { useState, useEffect } from 'react';
import { ViewType } from '../App';

interface DistributorVerificationSectionProps {
  onNavigate: (view: ViewType) => void;
}

const DistributorVerificationSection: React.FC<DistributorVerificationSectionProps> = ({ onNavigate }) => {
  const [shopUrl, setShopUrl] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [captchaChallenge, setCaptchaChallenge] = useState({ a: 0, b: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isOfficial, setIsOfficial] = useState(false);
  const [displayUrl, setDisplayUrl] = useState('');

  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    setCaptchaChallenge({
      a: Math.floor(Math.random() * 6),
      b: Math.floor(Math.random() * 6)
    });
    setCaptchaAnswer('');
  };

  const handleTabClick = (tab: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (tab === 'Product verification') {
      onNavigate('verification');
    } else if (tab === 'Distributor verification') {
      window.location.reload();
    } else if (tab === 'Is legit Hilma Biocare?') {
      onNavigate('legit-check');
    }
  };

  const isUrlValid = shopUrl.trim().length > 0;
  const isCaptchaValid = parseInt(captchaAnswer) === (captchaChallenge.a + captchaChallenge.b);
  const canSubmit = isUrlValid && isCaptchaValid;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setIsSubmitting(true);
    
    setTimeout(() => {
      const cleanUrl = shopUrl.trim().toLowerCase().replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0];
      const official = cleanUrl.includes('hilmabiocare');
      
      setIsOfficial(official);
      setDisplayUrl(cleanUrl);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1800);
  };

  const handleSendCustomEmail = () => {
    const subject = encodeURIComponent(`Distributor Verification Request - URL: ${displayUrl}`);
    const status = isOfficial ? "OFFICIAL" : "UNOFFICIAL";
    const body = encodeURIComponent(
      `Hello Hilma Biocare Team,\n\nI have verified a distributor on your website.\n\nWebsite Checked: ${displayUrl}\nSystem Result: ${status}\n\nPlease confirm if this distributor is authorized to sell authentic Hilma Biocare products.\n\nThank you.`
    );
    window.location.href = `mailto:partners@hilmabiocare.com?subject=${subject}&body=${body}`;
  };

  const handleReset = () => {
    setShopUrl('');
    setIsSuccess(false);
    generateCaptcha();
  };

  return (
    <div className="bg-white font-sans text-hilma-gray pb-20">
      <section className="py-12 md:py-20 bg-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-hilma-blue/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">
            {/* Left Content Column */}
            <div className="lg:w-7/12">
              <div className="text-center lg:text-left mb-10">
                <h1 className="text-4xl md:text-5xl font-bold font-mont text-hilma-gray mb-8">
                  Distributor verification
                </h1>
                
                <nav className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10">
                  {['Product verification', 'Distributor verification', 'Is legit Hilma Biocare?'].map((tab) => (
                    <a 
                      key={tab}
                      href="#" 
                      onClick={handleTabClick(tab)}
                      className={`px-4 py-2 text-sm font-semibold rounded-full border transition-all ${
                        tab === 'Distributor verification' 
                          ? 'border-hilma-blue text-hilma-blue bg-hilma-blue/5' 
                          : 'border-gray-200 text-gray-500 hover:border-hilma-blue hover:text-hilma-blue'
                      }`}
                    >
                      {tab}
                    </a>
                  ))}
                </nav>

                <div className="text-lg text-gray-500 space-y-4 mb-8 leading-relaxed font-light">
                  <p>
                    If you bought Hilma Biocare product and would like to check its authenticity, please use the 
                    <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('verification'); }} className="text-hilma-blue mx-1 hover:underline">Product Verification form</a>. 
                    Here you can verify any supplier to be sure that it is selling original Hilma Biocare products and avoid buying fake ones.
                  </p>
                  <p>
                    Please enter supplier name, website address and your email. Our manager will respond to your request via email.
                  </p>
                </div>
              </div>

              {/* Form Section */}
              <div className="bg-white p-8 md:p-12 shadow-2xl rounded-3xl border border-gray-100">
                {!isSuccess ? (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">
                        Shop URL:
                      </label>
                      <div className="relative group">
                        <input
                          type="text"
                          placeholder="distributor.com or t.me/user"
                          value={shopUrl}
                          onChange={(e) => setShopUrl(e.target.value)}
                          className={`w-full px-6 py-4 bg-gray-50 border-2 rounded-2xl focus:outline-none focus:ring-2 focus:ring-hilma-blue/20 transition-all text-lg ${
                            isUrlValid ? 'border-green-400' : 'border-gray-200 group-hover:border-gray-300'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">
                        Are you a robot?
                      </label>
                      <div className="flex items-center space-x-4">
                        <span className="text-2xl font-bold text-hilma-gray bg-gray-100 px-4 py-3 rounded-xl min-w-[100px] text-center">
                          {captchaChallenge.a} + {captchaChallenge.b} =
                        </span>
                        <div className="relative flex-grow group">
                          <input
                            type="text"
                            placeholder="?"
                            value={captchaAnswer}
                            onChange={(e) => setCaptchaAnswer(e.target.value)}
                            className={`w-full px-6 py-4 bg-gray-50 border-2 rounded-2xl focus:outline-none focus:ring-2 focus:ring-hilma-blue/20 transition-all text-xl font-bold ${
                              isCaptchaValid ? 'border-green-400' : 'border-gray-200 group-hover:border-gray-300'
                            }`}
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={!canSubmit || isSubmitting}
                      className={`w-full py-5 rounded-full text-white font-bold text-lg uppercase tracking-widest flex items-center justify-center space-x-3 transition-all ${
                        canSubmit && !isSubmitting
                          ? 'bg-hilma-blue hover:bg-hilma-blue/90 shadow-lg shadow-hilma-blue/30 active:scale-95'
                          : 'bg-gray-300 cursor-not-allowed opacity-70'
                      }`}
                    >
                      {isSubmitting ? (
                        <div className="flex items-center space-x-3">
                          <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Sending Secure Request...</span>
                        </div>
                      ) : (
                        <>
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                          <span>Start verification</span>
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-10 animate-fade-in">
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${isOfficial ? 'bg-green-100' : 'bg-red-100'}`}>
                      <svg className={`w-10 h-10 ${isOfficial ? 'text-green-500' : 'text-red-500'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-hilma-gray mb-6">
                      <span className="font-mono block text-xl mb-2">{displayUrl}</span>
                      <span className={isOfficial ? 'text-green-500' : 'text-hilma-red'}>
                        {isOfficial ? 'identified as official link' : 'identified as unofficial link'}
                      </span>
                    </h3>
                    
                    <div className="flex flex-col space-y-4">
                      <button
                        onClick={handleSendCustomEmail}
                        className="w-full px-8 py-4 border-2 border-hilma-blue text-hilma-blue rounded-full font-bold uppercase tracking-wide hover:bg-hilma-blue hover:text-white transition-all"
                      >
                        Email Support these findings
                      </button>
                      <button
                        onClick={handleReset}
                        className="w-full px-8 py-4 bg-hilma-blue text-white rounded-full font-bold uppercase tracking-wide hover:bg-hilma-blue/90 transition-all shadow-md shadow-hilma-blue/20"
                      >
                        Check one more
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side Callout Column */}
            <div className="lg:w-5/12">
              <div className="bg-gray-50 rounded-[2.5rem] p-8 md:p-12 border border-gray-100 shadow-sm flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all duration-500">
                <div className="w-20 h-20 bg-hilma-blue/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-hilma-blue" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold font-mont text-hilma-gray mb-4">
                  Need to check Hilma Biocare product?
                </h3>
                <p className="text-gray-500 mb-8 font-light leading-relaxed">
                  Start <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('verification'); }} className="text-hilma-blue font-bold hover:underline">Product Verification</a> authenticity of the Hilma Biocare product.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DistributorVerificationSection;
