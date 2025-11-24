import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Search } from 'lucide-react';
import heroBg from '../assets/hero-bg.jpg';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery, setSearchLocation, setSearchExperience } from '@/redux/jobSlice';
import ChatWidget from './ChatWidget';
import axios from 'axios';

const JOB_API = "http://localhost:8000/api/v1/job/get"; // Change to your deployed URL if needed

const experienceOptions = [
  "Fresher", "1 Year", "2 Years", "3 Years", "4 Years", "5+ Years"
];

const HeroSection = () => {
  const [jobs, setJobs] = useState([]);
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');

  const [experience, setExperience] = useState('');
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const resultsRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Fetch jobs from backend
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get(JOB_API, { withCredentials: true });
        setJobs(res.data.jobs || []);
      } catch (err) {
        setJobs([]);
      }
    };
    fetchJobs();
  }, []);

  // Search handler
  const searchJobHandler = () => {
    let filtered = jobs;
    if (query.trim()) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(query.toLowerCase()) ||
        job.description.toLowerCase().includes(query.toLowerCase()) ||
        (job.company?.name || '').toLowerCase().includes(query.toLowerCase())
      );
    }
    if (location.trim()) {
      filtered = filtered.filter(job =>
        job.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (experience.trim()) {
      filtered = filtered.filter(job =>
        (job.experienceLevel || '').toLowerCase().includes(experience.toLowerCase())
      );
    }
    setResults(filtered);
    setShowResults(true);
  };

  // Hide results when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (resultsRef.current && !resultsRef.current.contains(event.target)) {
        setShowResults(false);
      }
    }
    if (showResults) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showResults]);

  return (
    <>
      <section
        className="text-center py-20 px-4 relative overflow-hidden"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      >
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>
        <div className="relative z-10 flex flex-col items-center gap-8 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <span className="px-6 py-2 rounded-full bg-white/90 text-[#3b02f8] font-bold text-sm shadow-lg tracking-wide uppercase">
            🚀 We help you find your dream job
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-white drop-shadow-md">
            Search, Apply & <br />
            Get Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a29bfe] to-[#6c5ce7] drop-shadow-none">Dream Jobs</span>
          </h1>
          <p className="text-gray-100 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
            Explore thousands of verified opportunities and take the next step in your career journey with confidence!
          </p>

          {/* Naukri-style Search Bar */}
          <div className="relative w-full max-w-4xl mx-auto mt-6" ref={resultsRef}>
            <div className="flex flex-col md:flex-row gap-2 border border-white/20 shadow-2xl rounded-2xl items-center bg-white/95 backdrop-blur-md p-3 transition-all hover:shadow-blue-500/20 hover:scale-[1.01]">
              <div className="flex items-center flex-1 w-full border-b md:border-b-0 md:border-r border-gray-200 px-2">
                <Search className="text-gray-400 w-5 h-5 mr-2" />
                <input
                  type="text"
                  placeholder="Enter skills / designations"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  className="w-full py-3 bg-transparent focus:outline-none text-gray-700 font-medium placeholder:font-normal"
                />
              </div>
              <div className="flex items-center flex-1 w-full border-b md:border-b-0 md:border-r border-gray-200 px-2">
                <input
                  type="text"
                  placeholder="Enter location"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  className="w-full py-3 bg-transparent focus:outline-none text-gray-700 font-medium placeholder:font-normal"
                />
              </div>

              <div className="flex items-center w-full md:w-auto px-2">
                <select
                  value={experience}
                  onChange={e => setExperience(e.target.value)}
                  className="w-full md:w-auto py-3 bg-transparent focus:outline-none text-gray-700 font-medium cursor-pointer"
                >
                  <option value="">Experience</option>
                  {experienceOptions.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <Button
                onClick={() => {
                  dispatch(setSearchedQuery(query));
                  dispatch(setSearchLocation(location));
                  dispatch(setSearchExperience(experience));
                  navigate("/jobs");
                }}
                type="button"
                className="w-full md:w-auto bg-[#3b02f8] hover:bg-[#2a01b0] text-white px-8 py-6 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-blue-600/50"
              >
                Search
              </Button>
            </div>

            {/* Popup Results */}
            {showResults && (
              results.length > 0 ? (
                <div className="w-full bg-white/95 backdrop-blur-xl border border-white/20 rounded-2xl mt-4 shadow-2xl z-20 absolute left-0 max-h-96 overflow-y-auto custom-scrollbar">
                  {results.map(job => (
                    <div key={job._id} className="px-6 py-4 hover:bg-blue-50/50 cursor-pointer text-left border-b border-gray-100 last:border-0 transition-colors group">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-lg text-gray-800 group-hover:text-blue-600 transition-colors">{job.title}</p>
                          <p className="text-sm font-medium text-gray-500">{job.company?.name} • {job.location}</p>
                        </div>
                        <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">{job.jobType}</span>
                      </div>
                      <div className="flex gap-4 mt-2 text-xs text-gray-500 font-medium">
                        <span>💰 {job.salary} LPA</span>
                        <span>🎓 {job.experienceLevel || "N/A"} Exp</span>
                        <span>🕒 {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : "N/A"}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="w-full bg-white/95 backdrop-blur-xl border border-white/20 rounded-2xl mt-4 shadow-2xl z-20 absolute left-0 p-6 text-center text-gray-500 font-medium">
                  No results found for “{query}” 😔
                </div>
              )
            )}
          </div>
        </div>
      </section>
      <ChatWidget />
    </>
  );
};

export default HeroSection;
