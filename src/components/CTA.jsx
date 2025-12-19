const CTA = () => {
  return (
    <section
      className="relative py-24 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop')",
      }}
    >
      <div className="absolute inset-0 bg-slate-900/60"></div>
      <div className="container mx-auto px-6 relative z-10 text-center text-white">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          Learn more about our listing process, as well as our
          <br className="hidden md:block" />
          additional staging and design work.
        </h2>
        <button className="bg-white text-slate-900 px-8 py-3 font-semibold rounded hover:bg-gray-100 transition-colors">
          LEARN MORE
        </button>
      </div>
    </section>
  );
};


export default CTA;