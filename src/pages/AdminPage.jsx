import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  MessageSquare, 
  Mail, 
  PlusCircle 
} from 'lucide-react';
import Projects from '../components/Projects';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('projects');

  // Helper to determine which content to show
  const renderContent = () => {
    switch (activeTab) {
      case 'projects':
        return <AddProject />;
      case 'clients':
        return <AddClient />;
      case 'contacts':
        return <ViewContacts />;
      case 'subscribers':
        return <ViewSubscribers />;
      default:
        return <AddProject />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 text-white flex-shrink-0 hidden md:block">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <p className="text-slate-400 text-sm">Flipr Task</p>
        </div>
        <nav className="p-4 space-y-2">
          <SidebarBtn 
            label="Project Management" 
            icon={<Briefcase size={20} />} 
            active={activeTab === 'projects'} 
            onClick={() => setActiveTab('projects')} 
          />
          <SidebarBtn 
            label="Client Management" 
            icon={<Users size={20} />} 
            active={activeTab === 'clients'} 
            onClick={() => setActiveTab('clients')} 
          />
          <SidebarBtn 
            label="Contact Submissions" 
            icon={<MessageSquare size={20} />} 
            active={activeTab === 'contacts'} 
            onClick={() => setActiveTab('contacts')} 
          />
          <SidebarBtn 
            label="Subscribers" 
            icon={<Mail size={20} />} 
            active={activeTab === 'subscribers'} 
            onClick={() => setActiveTab('subscribers')} 
          />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
            {renderContent()}
        </div>
      </main>
    </div>
  );
};

// --- Sub Components for each Section ---

// 1. ADD PROJECT SECTION

  const compressImage = (file) => {
    return new Promise((resolve) => {
      const maxWidth = 800; // Max width for the image
      const maxHeight = 800; // Max height for the image
      const reader = new FileReader();

      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          let width = img.width;
          let height = img.height;

          // Calculate new dimensions if they exceed max
          if (width > height) {
            if (width > maxWidth) {
              height *= maxWidth / width;
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width *= maxHeight / height;
              height = maxHeight;
            }
          }

          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);

          // Convert to Blob (JPEG with 0.7 quality)
          canvas.toBlob(
            (blob) => {
              // Create a new File object from the blob to mimic the original file input
              const compressedFile = new File([blob], file.name, {
                type: "image/jpeg",
                lastModified: Date.now(),
              });
              resolve(compressedFile);
            },
            "image/jpeg",
            0.7 // Quality (0.1 to 1.0)
          );
        };
      };
    });
  };

const AddProject = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState("");

   const [projects,setProjects] = useState([]);
      const [loading, setLoading] = useState(true);
  
  
      useEffect(()=>{
  
        const fetchProjects = async () => {
        try {
          // Fetch data from your backend API
          // Note: Ensure your backend is running on localhost:5000 (or your configured port)

        //   const response = await fetch('http://localhost:5000/api/projects');
            const response = await fetch(
              `${import.meta.env.VITE_API_URL}/projects`
            );
          
          if (!response.ok) {
            throw new Error('Failed to fetch projects');
          }
  
          const data = await response.json();
          console.log(data);
          setProjects(data); // Update state with backend data
          setLoading(false);
        } catch (error) {
          console.error("Error fetching projects:", error);
          setLoading(false);
        }
  
      }
      fetchProjects();
      },[])

  // --- Image Compression Utility ---


  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Compressing and Submitting...");

    try {
      const data = new FormData();
      data.append("name", name);
      data.append("description", description);

      if (image) {
        console.log("Original size:", (image.size / 1024).toFixed(2) + " KB");
        
        // Compress the image before appending
        const compressedImage = await compressImage(image);
        
        console.log("Compressed size:", (compressedImage.size / 1024).toFixed(2) + " KB");
        data.append("image", compressedImage);
      }

      const res = await fetch(`${import.meta.env.VITE_API_URL}/projects`, {
        method: "POST",
        body: data,
      });

      if (res.ok) {
        setStatus("Project added successfully!");
        setName("");
        setDescription("");
        setImage(null);
        // Reset file input manually if needed
        document.getElementById("fileInput").value = ""; 
      } else {
        setStatus("Error adding project.");
      }
    } catch (err) {
      console.error(err);
      setStatus("Server connection error.");
    }
  };

  return (
    <>
      <div className="p-6 max-w-lg mx-auto bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Add New Project</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Project Image
            </label>
            <input
              id="fileInput"
              type="file"
              onChange={handleImageChange}
              accept="image/*"
              className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
          >
            Submit Project
          </button>
          {status && (
            <p className="text-sm text-center mt-2 text-gray-600">{status}</p>
          )}
        </form>
      </div>

      <div className=" mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((proj, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-300 overflow-hidden"
          >
            <img
              src={proj.image}
              className="w-full h-48 object-cover"
              alt={proj.name}
            />
            <div className="p-4 text-center">
              <h3 className="font-bold text-gray-800 mb-1">{proj.name}</h3>
              <p className="text-xs text-gray-400 mb-4">
                {proj.date} - {proj.time}
              </p>
              <button className="bg-orange-500 hover:bg-orange-600 text-white text-xs px-4 py-1.5 rounded transition-colors">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};




// 2. ADD CLIENT SECTION
// const AddClient = () => {
//   const [formData, setFormData] = useState({ name: '', designation: '', description: '', image: '' });
//   const [status, setStatus] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setStatus('Submitting...');
//     try {
//       const res = await fetch('http://localhost:5000/api/clients', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData),
//       });
//       if (res.ok) {
//         setStatus('Client added successfully!');
//         setFormData({ name: '', designation: '', description: '', image: '' });
//       } else {
//         setStatus('Error adding client.');
//       }
//     } catch (err) {
//         setStatus('Server connection error.');
//     }
//   };

//   return (
//     <div className="bg-white p-6 rounded-lg shadow-md">
//       <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
//         <PlusCircle className="text-green-600" /> Add Happy Client
//       </h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//                 <label className="block text-sm font-medium text-gray-700">Client Name</label>
//                 <input 
//                   type="text" 
//                   required
//                   className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
//                   value={formData.name}
//                   onChange={(e) => setFormData({...formData, name: e.target.value})}
//                 />
//             </div>
//             <div>
//                 <label className="block text-sm font-medium text-gray-700">Designation</label>
//                 <input 
//                   type="text" 
//                   required
//                   placeholder="e.g. CEO, Developer"
//                   className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
//                   value={formData.designation}
//                   onChange={(e) => setFormData({...formData, designation: e.target.value})}
//                 />
//             </div>
//         </div>
//         <div>
//             <label className="block text-sm font-medium text-gray-700">Client Image URL</label>
//             <input 
//               type="text" 
//               required
//               className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
//               value={formData.image}
//               onChange={(e) => setFormData({...formData, image: e.target.value})}
//             />
//         </div>
//         <div>
//             <label className="block text-sm font-medium text-gray-700">Description (Testimonial)</label>
//             <textarea 
//               required
//               rows="3"
//               className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
//               value={formData.description}
//               onChange={(e) => setFormData({...formData, description: e.target.value})}
//             />
//         </div>
//         <button type="submit" className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition">
//           Add Client
//         </button>
//         {status && <p className="text-center text-sm font-medium mt-2 text-green-600">{status}</p>}
//       </form>
//     </div>
//   );
// };


const AddClient = () => {
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState("");

   const [clients,setClients] = useState([]);
          const [loading, setLoading] = useState(true);
      
         useEffect(()=>{
      
            const fetchClients = async () => {
            try {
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


  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    try {
      const data = new FormData();
      data.append("name", name);
      data.append("designation", designation);
      data.append("description", description);
    
      if (image) {
        console.log("Original size:", (image.size / 1024).toFixed(2) + " KB");

        // Compress the image before appending
        const compressedImage = await compressImage(image);

        console.log(
          "Compressed size:",
          (compressedImage.size / 1024).toFixed(2) + " KB"
        );
        data.append("image", compressedImage);
      }

      const res = await fetch(`${import.meta.env.VITE_API_URL}/clients`, {
        method: "POST",
        body: data, // 👈 no headers
      });

      if (res.ok) {
        console.log(res.json());
        setStatus("Client added successfully!");
        setName("");
        setDesignation("");
        setDescription("");
        setImage(null);
      } else {
        setStatus("Error adding client.");
      }
    } catch (err) {
      console.error(err);
      setStatus("Server connection error.");
    }
  };

  return (
    <>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
          <PlusCircle className="text-green-600" /> Add Happy Client
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name & Designation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Client Name
              </label>
              <input
                type="text"
                required
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Designation
              </label>
              <input
                type="text"
                required
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
              />
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Client Image
            </label>
            <input
              type="file"
              required
              accept="image/*"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
              onChange={handleImageChange}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description (Testimonial)
            </label>
            <textarea
              required
              rows="3"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition"
          >
            Add Client
          </button>

          {status && (
            <p className="text-center text-sm font-medium mt-2 text-green-600">
              {status}
            </p>
          )}
        </form>
      </div>

      <div className=" mt-20 grid grid-cols-1 md:grid-cols-4 gap-8">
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
    </>
  );
};


// 3. VIEW CONTACTS SECTION
const ViewContacts = () => {
  const [contacts, setContacts] = useState([]);
  
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/admin/contacts`)
      .then((res) => res.json())
      .then((data) => setContacts(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Contact Form Submissions</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mobile</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">City</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {contacts.map((contact) => (
              <tr key={contact._id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{contact.fullName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{contact.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{contact.mobileNumber}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{contact.city}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    {new Date(contact.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
            {contacts.length === 0 && (
                <tr><td colSpan="5" className="p-4 text-center text-gray-500">No submissions found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 4. VIEW SUBSCRIBERS SECTION
const ViewSubscribers = () => {
    const [subscribers, setSubscribers] = useState([]);
  
    useEffect(() => {
      fetch(`${import.meta.env.VITE_API_URL}/admin/subscribers`)
        .then((res) => res.json())
        .then((data) => setSubscribers(data))
        .catch((err) => console.error(err));
    }, []);
  
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Newsletter Subscribers</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email Address</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subscribed Date</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {subscribers.map((sub) => (
                <tr key={sub._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{sub.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(sub.createdAt).toLocaleDateString()} {new Date(sub.createdAt).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
              {subscribers.length === 0 && (
                  <tr><td colSpan="2" className="p-4 text-center text-gray-500">No subscribers yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
};

// Helper Component for Sidebar Buttons
const SidebarBtn = ({ label, icon, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
      active ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-300 hover:bg-slate-700'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

export default AdminPanel;