
import {useState,useEffect} from 'react';

const Projects = () => {

    const [projects,setProjects] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(()=>{

      const fetchProjects = async () => {
      try {
        // Fetch data from your backend API
       
        // const response = await fetch(
        //   "https://backendapi-d4a2.onrender.com/api/projects"
        // );
         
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

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-blue-500 text-center mb-4">
          Our Projects
        </h2>
        <p className="text-center text-gray-500 mb-12">
          Explore what buyers are looking for and suggest projects that will
          bring clients top value.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
      </div>
    </section>
  );
};

export default Projects;