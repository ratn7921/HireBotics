import React from 'react';
import LatestJobCards from './LatestJobCards';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const LatestJobs = () => {
    const { allJobs } = useSelector(store => store.job);

    return (
        <div className='max-w-7xl mx-auto my-20 px-4 sm:px-6 lg:px-8'>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h1 className='text-3xl font-bold text-gray-900 mb-2'>
                            Popular Jobs
                        </h1>
                        <p className='text-gray-500'>
                            Discover thousands of popular job opportunities for your career
                        </p>
                    </div>
                    <Link to="/jobs" className="hidden md:flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors">
                        See All Jobs <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                </div>

                {allJobs && allJobs.length > 0 ? (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                        {allJobs.slice(0, 6).map((job) => (
                            <motion.div
                                key={job._id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3 }}
                                whileHover={{ y: -5 }}
                                className="h-full"
                            >
                                <LatestJobCards job={job} />
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className='text-center py-12 bg-white rounded-xl border border-gray-100'>
                        <p className='text-gray-500 text-lg'>No jobs available at the moment</p>
                    </div>
                )}

                <div className="mt-8 text-center md:hidden">
                    <Link to="/jobs" className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors">
                        See All Jobs <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default LatestJobs;
