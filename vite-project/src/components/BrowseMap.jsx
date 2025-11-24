// components/BrowseMap.jsx
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Custom marker icon fix (default marker icon won't load without this)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Sample job data with location
const jobLocations = [
  {
    id: 1,
    company: 'Google',
    title: 'Frontend Developer',
    location: 'Mountain View, CA',
    lat: 37.4221,
    lng: -122.0841,
  },
  {
    id: 2,
    company: 'Microsoft',
    title: 'Software Engineer',
    location: 'Redmond, WA',
    lat: 47.6396,
    lng: -122.1281,
  },
  {
    id: 3,
    company: 'TCS',
    title: 'Backend Developer',
    location: 'Pune, India',
    lat: 18.5204,
    lng: 73.8567,
  },
];

const BrowseMap = () => {
  return (
    <div className="h-[80vh] w-full">
      <MapContainer center={[20, 0]} zoom={2} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='© OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {jobLocations.map((job) => (
          <Marker key={job.id} position={[job.lat, job.lng]}>
            <Popup>
              <strong>{job.title}</strong><br />
              {job.company}<br />
              <em>{job.location}</em>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default BrowseMap;


// import React, { useEffect, useState } from 'react';
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import L from 'leaflet';

// // Fix for default marker icons
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
//   iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
//   shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
// });

// const BrowseMap = () => {
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     async function fetchJobs() {
//       try {
//         const response = await fetch('/api/jobs'); // Adjust API URL as needed
//         if (!response.ok) throw new Error('Network response was not ok');
//         const data = await response.json();
//         setJobs(data);
//       } catch (err) {
//         setError(err.message || 'Failed to fetch jobs');
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchJobs();
//   }, []);

//   if (loading) return <div>Loading jobs...</div>;
//   if (error) return <div>Error loading jobs: {error}</div>;

//   return (
//     <div className="h-[80vh] w-full">
//       <MapContainer center={[20, 0]} zoom={2} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
//         <TileLayer
//           attribution='© OpenStreetMap contributors'
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />

//         {jobs.map((job) => (
//           <Marker key={job._id} position={[job.lat, job.lng]}>
//             <Popup>
//               <strong>{job.title}</strong><br />
//               {job.company}<br />
//               <em>{job.location}</em>
//             </Popup>
//           </Marker>
//         ))}
//       </MapContainer>
//     </div>
//   );
// };

// export default BrowseMap;
