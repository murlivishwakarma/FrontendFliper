
import React from "react";


const Intro = () => {
  return (
    <section className="py-20 overflow-hidden bg-white">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-blue-500 font-bold text-xl mb-2">
            Not Your Average Realtor
          </h2>
          <p className="text-gray-500 leading-relaxed mb-6">
            Real estate journey is exciting, confusing, and stressful. We handle
            the process from start to finish so you can relax. We are more than
            just sales.
          </p>
          {/* Decorative dots pattern simulated with CSS grid or SVG */}
          <div className="grid grid-cols-6 gap-2 w-24 opacity-20">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="w-1 h-1 bg-blue-600 rounded-full"></div>
            ))}
          </div>
        </div>

        <div className="relative h-96">
          {/* Decorative Circles */}
          <div className="absolute top-0 right-10 w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-xl z-10">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop"
              alt="House interior"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-10 w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white shadow-xl z-20">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop"
              alt="Real estate agent"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Accents */}
          <div className="absolute top-0 left-1/3 w-8 h-8 bg-blue-500 rounded-full"></div>
          <div className="absolute bottom-1/3 right-0 w-4 h-4 bg-orange-500 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};
export default Intro;