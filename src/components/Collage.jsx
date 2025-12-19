import React from "react";


const Collage = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="relative group overflow-hidden rounded shadow-lg">
            <div className="absolute -top-4 -left-4 w-12 h-12 border-l-4 border-t-4 border-orange-500 z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=800&auto=format&fit=crop"
              className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
              alt="Modern living room"
            />
          </div>
          <div className="md:col-span-2 grid grid-cols-2 gap-4">
            <div className="rounded shadow-lg overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800&auto=format&fit=crop"
                className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                alt="Office space"
              />
            </div>
            <div className="relative rounded shadow-lg overflow-visible group">
              <div className="rounded overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop"
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                  alt="Meeting"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-blue-100 rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collage;