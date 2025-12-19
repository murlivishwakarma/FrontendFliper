import React, { useEffect, useState } from "react";

const Testimonials = () => {
      
    const [clients,setClients] = useState([]);
        const [loading, setLoading] = useState(true);
    
       useEffect(()=>{
    
          const fetchClients = async () => {
          try {
            // const response = await fetch(
            //   "https://backendapi-d4a2.onrender.com/api/clients"
            // );
             const response = await fetch(
               `${import.meta.env.VITE_API_URL}/clients`
             );
            
            if (!response.ok) {
              throw new Error('Failed to fetch projects');
            }
    
            const data = await response.json();
            console.log(data);
            setClients(data); // Update state with backend data
            setLoading(false);
          } catch (error) {
            console.error("Error fetching projects:", error);
            setLoading(false);
          }
    
        }
        fetchClients();
        },[])


  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-blue-500 mb-15">
          Happy Clients
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {clients.map((client, i) => (
            <div
              key={i}
              className="bg-white rounded-lg shadow border border-gray-100 overflow-hidden hover:-translate-y-1 transition-transform duration-300"
            >
              {/* IMAGE SECTION (LARGE) */}
              <div className="h-56 w-full">
                <img
                  src={client.image}
                  alt={client.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* CONTENT SECTION (SMALL) */}
              <div className="p-4 text-center">
                <p className="text-xs text-gray-500 italic line-clamp-3">
                  “{client.description}”
                </p>

                <h4 className="mt-3 font-bold text-sm text-blue-600">
                  {client.name}
                </h4>

                <span className=" text-xs text-gray-400">
                  {client.designation}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;