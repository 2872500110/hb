
import React from 'react';

interface NewsModalProps {
  onClose: () => void;
}

const NewsModal: React.FC<NewsModalProps> = ({ onClose }) => {
  const newsItems = [
    {
      id: 1,
      text: "Hilma Biocare Introduces new product - Tirzepatide.",
      link: "/product/tirzepatide/"
    },
    {
      id: 2,
      text: "In some markets, Hilma Biocare tablets may be available in different packaging.",
      link: "/different-packaging/"
    },
    {
      id: 3,
      text: "The products received new security seals.",
      link: "/the-products-received-new-security-seals/"
    },
    {
      id: 4,
      text: "A new product is available in the range: Semaglutide.",
      link: "/product/semaglutide/"
    }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Content */}
      <div className="relative bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-modal-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-8 md:p-12">
          <h3 className="text-3xl md:text-4xl font-bold font-mont text-hilma-red text-center mb-10">
            Attention: important news:
          </h3>

          <div className="space-y-6 mb-10">
            {newsItems.map((item, index) => (
              <React.Fragment key={item.id}>
                <div className="flex items-start space-x-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-hilma-red/10 text-hilma-red rounded-full flex items-center justify-center font-bold text-lg">
                    {index + 1}
                  </span>
                  <p className="text-lg md:text-xl font-bold text-hilma-gray leading-tight">
                    {item.text}
                  </p>
                </div>
                {index < newsItems.length - 1 && (
                  <div className="h-px bg-gray-100"></div>
                )}
              </React.Fragment>
            ))}
          </div>

          <button
            onClick={onClose}
            className="w-40 py-4 bg-hilma-blue text-white rounded-full font-bold text-lg uppercase tracking-wide mx-auto block hover:bg-hilma-blue/90 shadow-xl shadow-hilma-blue/20 transition-transform active:scale-95"
          >
            Close
          </button>
        </div>
      </div>
      
      <style>{`
        @keyframes modal-in {
          0% { transform: scale(0.9); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-modal-in {
          animation: modal-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default NewsModal;
