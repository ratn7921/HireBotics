
import React from 'react'
import LatestJobCards from './LatestJobCards';
import { useSelector } from 'react-redux';

// const randomJobs = [1, 2, 3, 4, 5, 6, 7, 8];

const LatestJobs = () => {
    const { allJobs } = useSelector(store => store.job);

    return (
        <div className='max-w-7xl mx-auto my-20 px-4'>
            <div className="text-center mb-12">
                <h1 className='text-4xl md:text-5xl font-bold mb-4'><span className='text-[#6A38C2]'>Latest & Top </span> Job Openings</h1>
                <p className="text-gray-500 text-lg">Discover the best opportunities tailored for you</p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-5'>
                {
                    allJobs.length <= 0 ? <span className="col-span-full text-center text-gray-500">No Job Available</span> : allJobs?.slice(0, 6).map((job) => <LatestJobCards key={job._id} job={job} />)
                }
            </div>
        </div>
    )
}

export default LatestJobs
