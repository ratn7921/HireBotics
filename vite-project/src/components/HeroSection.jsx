import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Search, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  }

  return (
    <section className="bg-[#F8FAFC] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="text-left space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-[1.15] tracking-tight">
            Take the right steps to find the <span className="text-blue-600">right job</span> for you
          </h1>
          <p className="text-lg text-gray-500 max-w-lg leading-relaxed">
            Platform users who are passionate about what they do can find a lot of job opportunities.
          </p>

          {/* Search Bar */}
          <div className="bg-white p-2 rounded-lg shadow-lg border border-gray-100 flex flex-col sm:flex-row items-center gap-2 max-w-xl">
            <div className="flex-1 flex items-center px-4 w-full h-12 border-b sm:border-b-0 sm:border-r border-gray-100">
              <Search className="w-5 h-5 text-gray-400 mr-3" />
              <input
                type="text"
                placeholder="Job title or keyword"
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
              />
            </div>
            <div className="flex-1 flex items-center px-4 w-full h-12">
              <MapPin className="w-5 h-5 text-gray-400 mr-3" />
              <input
                type="text"
                placeholder="Location (e.g. NY)"
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
              />
            </div>
            <Button
              onClick={searchJobHandler}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white h-12 px-8 rounded-md font-medium transition-colors"
            >
              Find Job
            </Button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center md:justify-end">
          {/* Abstract Background Shapes */}
          <div className="absolute top-10 right-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute top-10 right-40 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

          {/* Main Image */}
          <div className="relative z-10">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop"
              alt="Professional Woman"
              className="w-full max-w-md object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
