
import React from "react";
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

const Features = () => {
  const features = [
    {
      icon: <Home className="w-8 h-8" />,
      title: "Potential ROI",
      desc: "Whether you are looking to buy a new home or renovate your current one, we ensure the best possible value.",
    },
    {
      icon: <PenTool className="w-8 h-8" />,
      title: "Design",
      desc: "Our expert interior designers will help create the perfect look for your home or investment.",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Marketing",
      desc: "Helping our clients reach the right audience, market needs, and showing properties properly.",
    },
  ];

  return (
    <section className="py-16 bg-white relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-blue-500">Why Choose Us?</h2>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {features.map((item, index) => (
          <div
            key={index}
            className="p-6 rounded-lg hover:bg-gray-50 transition-colors duration-300"
          >
            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              {item.icon}
            </div>
            <h3 className="font-bold text-lg mb-2 text-slate-800">
              {item.title}
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Features;