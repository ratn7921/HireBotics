import React from 'react'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const LatestJobCards = ({ job }) => {
    const navigate = useNavigate();
    return (
        <div onClick={() => navigate(`/description/${job._id}`)} className='p-6 rounded-xl shadow-md bg-white border border-gray-100 cursor-pointer hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 group'>
            <div className='flex items-center justify-between mb-4'>
                <div>
                    <h1 className='font-bold text-lg text-gray-800 group-hover:text-[#3b02f8] transition-colors'>{job?.company?.name}</h1>
                    <p className='text-sm text-gray-500'>India</p>
                </div>
                {/* You could add a company logo here if available */}
            </div>
            <div className='mb-4'>
                <h1 className='font-bold text-xl my-2 text-gray-900'>{job?.title}</h1>
                <p className='text-sm text-gray-600 line-clamp-2'>{job?.description}</p>
            </div>
            <div className='flex flex-wrap items-center gap-2 mt-4'>
                <Badge className={'text-blue-700 bg-blue-50 hover:bg-blue-100 font-bold px-3 py-1'} variant="ghost">{job?.position} Positions</Badge>
                <Badge className={'text-[#F83002] bg-red-50 hover:bg-red-100 font-bold px-3 py-1'} variant="ghost">{job?.jobType}</Badge>
                <Badge className={'text-[#7209b7] bg-purple-50 hover:bg-purple-100 font-bold px-3 py-1'} variant="ghost">{job?.salary} LPA</Badge>
            </div>

        </div>
    )
}

export default LatestJobCards