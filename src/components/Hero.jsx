
import React from "react";
import { Phone } from "lucide-react";   
import { Layers } from "lucide-react";
import { useState } from "react";
const Hero = () => {


    const [formData, setFormData] = useState({
      fullName: "",
      email: "",
      mobileNumber: "",
      city: "",
    });

    const [status, setStatus] = useState("");

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    };

    const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    try {
    //   const res = await fetch(
    //     "https://backendapi-d4a2.onrender.com/api/contact",
    //     {
    //       method: "POST",
    //       headers: {
    //         "Content-Type": "application/json",
    //       },
    //       body: JSON.stringify(formData),
    //     }
    //   );

    const res = await fetch(`${import.meta.env.VITE_API_URL}/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });




      const data = await res.json();

      if (res.ok) {
        setStatus("Thank you! We will contact you soon.");
        setFormData({
          fullName: "",
          email: "",
          mobileNumber: "",
          city: "",
        });
      } else {
        setStatus(data.msg || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      setStatus("Server error. Please try again later.");
    }
  };



  return (
    <section className="relative h-[600px] flex items-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-slate-900/40"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Text */}
        <div className="text-white pt-10 md:pt-0">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Consultation,
            <br />
            Design,
            <br />& Marketing
          </h1>
        </div>

        {/* Right Form Card */}
        <div className="flex justify-center md:justify-end">
          <div className="bg-slate-800/90 p-8 rounded-lg shadow-2xl w-full max-w-sm backdrop-blur-sm border-t-4 border-blue-500">
            <h3 className="text-white text-xl font-semibold mb-1">
              Get a Free
            </h3>
            <h2 className="text-white text-2xl font-bold mb-6">Consultation</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                required
                value={formData.fullName}
                onChange={handleChange}
                className="w-full bg-transparent border border-gray-500 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-400 placeholder-gray-400 text-sm"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email Address"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent border border-gray-500 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-400 placeholder-gray-400 text-sm"
              />
              <input
                type="tel"
                name="mobileNumber"
                placeholder="Mobile Number"
                required
                value={formData.mobileNumber}
                onChange={handleChange}
                className="w-full bg-transparent border border-gray-500 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-400 placeholder-gray-400 text-sm"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className="w-1/2 bg-transparent border border-gray-500 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-400 placeholder-gray-400 text-sm"
                />
              </div>
              <button
                 type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded mt-2 transition-colors">
                Get Quick Quote
              </button>
              {status && (
                <p className="text-sm text-center text-green-400 mt-2">
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;