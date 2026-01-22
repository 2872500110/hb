
import React from 'react';
import { ViewType } from '../App';

interface LegitCheckSectionProps {
  onNavigate: (view: ViewType) => void;
}

const LegitCheckSection: React.FC<LegitCheckSectionProps> = ({ onNavigate }) => {
  const handleVerificationClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('verification');
  };

  return (
    <div className="bg-white font-sans text-hilma-gray">
      {/* Intro Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center md:text-left flex flex-col md:flex-row items-center md:items-start space-y-8 md:space-y-0 md:space-x-12">
            <div className="flex-1">
              <h1 className="text-4xl md:text-6xl font-bold font-montserrat tracking-tight mb-8">
                Is legit Hilma Biocare?<sup className="text-lg">TM</sup>
              </h1>

              <p className="text-xl text-gray-500 leading-relaxed font-light">
                Hilma Biocare products are widely known for their high quality and reliability, and have received many positive reviews from sports and fitness professionals around the world. This indicates that the Hilma Biocare company strives to meet high standards and implements advanced technologies in the production process of its products, which guarantees its efficiency and quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold font-montserrat text-center mb-16">
              Legality or international standards
            </h2>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center mb-20">
              {[
                { num: "78", label: "Countries are delivered" },
                { num: "46", label: "More types of production" },
                { num: "8", label: "Years of experience" },
                { num: "12", label: "Stages of quality control" }
              ].map((stat) => (
                <div key={stat.label} className="group p-8 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100">
                  <div className="text-5xl md:text-6xl font-bold text-hilma-blue mb-4 group-hover:scale-110 transition-transform">
                    {stat.num}
                  </div>
                  <div className="text-sm font-bold text-gray-400 uppercase tracking-widest leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                   <img 
                    src="https://hilmabiocare.com/wp-content/uploads/2024/07/photo_2024-07-22_17-03-05.jpg" 
                    alt="Process" 
                    className="w-full h-auto"
                   />
                </div>
              </div>
              <div className="lg:w-1/2 space-y-6 text-lg text-gray-500 font-light leading-relaxed">
                <p>
                  It is important to note that Hilma Biocare products are manufactured in strict accordance with international standards, which includes quality control at all stages of production. This allows the company to ensure the safety and effectiveness of its products, which is especially important for users who care about their health and training results.
                </p>
                <p>
                  Hilma Biocare products have been used for many years and during this time have proven themselves as a reliable and effective choice for athletes and fitness enthusiasts. Reviews on the Internet confirm the quality and effectiveness of the products, which creates a high degree of trust in the brand among consumers. Numerous positive reviews from athletes confirm that the product helps to achieve high results and improve physical fitness without harming health.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Standards Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-5/12 order-2 lg:order-1">
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white rotate-1 lg:-rotate-2">
                 <img 
                  src="https://hilmabiocare.com/wp-content/uploads/2024/06/HB_02.jpg" 
                  alt="Quality" 
                  className="w-full h-auto"
                 />
              </div>
            </div>
            <div className="lg:w-7/12 order-1 lg:order-2 space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold font-montserrat leading-tight">
                For personal needs does not contradict the laws
              </h2>
              <div className="space-y-6 text-lg text-gray-500 font-light leading-relaxed">
                <p>
                  The Hilma Biocare company carefully monitors the quality of its products. The original product has security codes on each package, which allows consumers to verify the authenticity of the purchased products. Hilma Biocare™ cares about consumers and regularly develops various means of protecting its products, which ensures the safety of patients and trust in the testing of our products. This once again confirms the company's desire to maintain a high level of quality and safety of its products.
                </p>
                <p>
                  If you purchase Hilma Biocare products for personal use, you can be sure that you are not violating any laws. In most countries, the purchase and use of such products for personal needs is not against the law, especially if the product is purchased from official and verified distributors. Thus, the use of Hilma Biocare products is legal and safe from the point of view of compliance with legislative requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-20 bg-white text-hilma-gray border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto space-y-8 text-center md:text-left">
            <p className="text-xl md:text-2xl font-light leading-relaxed text-hilma-gray">
              However, it should be remembered that laws may vary depending on the country, and it is important to always be aware of local regulations regarding the use of sports supplements and related products. In some cases, there may be specific requirements or restrictions that must be taken into account. Therefore, before purchasing and using Hilma Biocare products, it is recommended to familiarize yourself with local laws and consult with specialists to be sure of the full legality of your actions.
            </p>
            <p className="text-xl md:text-2xl font-light leading-relaxed text-hilma-gray">
              Thus, Hilma Biocare products enjoy a well-deserved reputation for their quality and reliability, and their use in most cases is legal and safe. However, it is always important to be vigilant and aware of local legislation to avoid possible misunderstandings.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LegitCheckSection;
