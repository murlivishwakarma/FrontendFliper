import {useState,useEffect} from "react";
import {
  Layers,
  Menu,
  X,
  Home,
  PenTool,
  TrendingUp,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  CreditCard,
  Check,
  ArrowRight,
  Mail,
  Phone,
} from "lucide-react";

const Footer = () => {

        const [email, setEmail] = useState("");


       const handleSubscribe =async (e) => {
            
            alert("Subscribed!");

            // const response = await fetch(
            //   "https://backendapi-d4a2.onrender.com/api/subscribe",
            //   {
            //     method: "POST",
            //     headers: {
            //       "Content-Type": "application/json",
            //     },
            //     body: JSON.stringify({ email: email }),
            //   }
            // );

            const response = await fetch(
              `${import.meta.env.VITE_API_URL}/subscribe`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ email: email }),
              }
            );



             
       
            const data = await response.json();
            console.log(data);

  }

       const handleSubscribeChange = (e) => {
            setEmail(e.target.value);
         }

  return (
    <footer className="bg-blue-600 text-white py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Col 1 */}
        <div>
          <div className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Layers className="text-white w-6 h-6" />
            <span>
              Real<span className="font-light">Trust</span>
            </span>
          </div>
          <p className="text-sm text-blue-100 mb-1">
            Copyright © 2025 Real Trust.
          </p>
          <p className="text-sm text-blue-100">All rights reserved.</p>
        </div>
        {/* Col 2 */}
        <div>
          <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
          <ul className="text-sm space-y-2 text-blue-100">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>
        {/* Col 3 */}
        <div>
          <h4 className="font-bold mb-4 text-lg">Services</h4>
          <ul className="text-sm space-y-2 text-blue-100">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Consultation
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Interior Design
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Marketing
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Staging
              </a>
            </li>
          </ul>
        </div>
        {/* Col 4 */}
        <div>
          <h4 className="font-bold mb-4 text-lg">Subscribe Us</h4>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-2 rounded-l text-white-800 w-full focus:outline-none text-bold  border border-gray-300 bg-white-800 placeholder-gray-400 text-sm"
              onChange={handleSubscribeChange}
            />
            <button 
            className="bg-slate-800 px-4 py-2 rounded-r hover:bg-slate-900 transition-colors text-sm"
              onClick={handleSubscribe}
            >
              Subscribe
            </button>
          </div>
          <div className="mt-6 flex space-x-4">
            <a
              href="#"
              className="text-white hover:text-blue-200 transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-white hover:text-blue-200 transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-white hover:text-blue-200 transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-white hover:text-blue-200 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      {/* Bottom Bar */}
      <div className="container mx-auto px-6 mt-12 pt-8 border-t border-blue-500/50 flex flex-col md:flex-row justify-between items-center text-xs text-blue-200">
        <p>Privacy Policy | Terms of Service</p>
        <div className="flex gap-4 mt-4 md:mt-0 items-center">
          <span className="flex items-center gap-1">
            <CreditCard className="w-4 h-4" /> Visa
          </span>
          <span className="flex items-center gap-1">
            <CreditCard className="w-4 h-4" /> MasterCard
          </span>
          <span className="flex items-center gap-1">
            <CreditCard className="w-4 h-4" /> PayPal
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;