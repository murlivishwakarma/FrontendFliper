import { useState } from "react";

const Subscribe = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();

    if (!email) {
      setStatus("Please enter an email");
      return;
    }

    try {
      setLoading(true);
      setStatus("");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/subscribe`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setStatus(data.msg); // "Subscribed successfully"
        setEmail("");
      } else {
        setStatus(data.msg); // "Email is already subscribed"
      }
    } catch (error) {
      console.error(error);
      setStatus("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form className="flex" onSubmit={handleSubscribe}>
        {/* <h4 className="font-bold mb-4 text-lg">Subscribe Us</h4> */}
    
        <input
          type="email"
          placeholder="Your email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="px-4 py-2 rounded-l w-full focus:outline-none border border-gray-300 text-sm"
        />

        <button
          type="submit"
          disabled={loading}
          className={`px-4 py-2 rounded-r text-sm text-white transition-colors
            ${loading ? "bg-gray-400" : "bg-slate-800 hover:bg-slate-900"}`}
        >
          {loading ? "Subscribing..." : "Subscribe"}
        </button>
      </form>

      {status && <p className="text-sm mt-2 text-green-600">{status}</p>}
    </div>
  );
};

export default Subscribe;
