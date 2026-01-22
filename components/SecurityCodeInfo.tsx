
import React from 'react';

const SecurityCodeInfo: React.FC = () => {
  const categories = [
    {
      title: "Injection pack",
      description: "Verification codes is situated on the label of vial inside the box.",
      img: "https://hilmabiocare.com/wp-content/uploads/2022/05/01.jpg"
    },
    {
      title: "Tablets pack",
      description: "You can find verification codes on the bottle inside the package.",
      img: "https://hilmabiocare.com/wp-content/uploads/2022/05/02.jpg"
    },
    {
      title: "Peptides",
      description: "Check the label on a bottle inside the box, to verify your product.",
      img: "https://hilmabiocare.com/wp-content/uploads/2022/05/03.jpg"
    },
    {
      title: "Tablets blister pack",
      description: "All blister products have verification codes on the rear side of the pack.",
      img: "https://hilmabiocare.com/wp-content/uploads/2022/05/04.jpg"
    },
    {
      title: "HGH pack",
      description: "Existing package of HGH does not have verification code, the new one (expected soon) will have it on the box.",
      img: "https://hilmabiocare.com/wp-content/uploads/2022/05/05.jpg"
    }
  ];

  return (
    <section className="py-20 bg-hilma-light-gray relative">
      {/* Decorative dots */}
      <div className="absolute top-10 left-10 text-hilma-blue/10">
        <svg width="100" height="100" fill="currentColor">
          <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2"></circle>
          </pattern>
          <rect width="100" height="100" fill="url(#dots)"></rect>
        </svg>
      </div>

      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-mont text-hilma-gray mb-4">
            Where can I see the security code?
          </h2>
          <div className="w-24 h-1 bg-hilma-blue mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="relative overflow-hidden h-64">
                <img 
                  src={cat.img} 
                  alt={cat.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold font-mont text-hilma-gray mb-3 group-hover:text-hilma-blue transition-colors">
                  {cat.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecurityCodeInfo;
