import React from 'react'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'
import { Avatar, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { MapPin } from 'lucide-react'

const LatestJobCards = ({ job }) => {
    const navigate = useNavigate();

    const daysAgoFunction = (mongodbTime) => {
        const createdAt = new Date(mongodbTime);
        const currentTime = new Date();
        const timeDifference = currentTime - createdAt;
        return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
    }

    return (
        <div onClick={() => navigate(`/description/${job._id}`)} className='bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col h-full group'>
            {/* Header: Logo & Time */}
            <div className='flex items-start justify-between mb-4'>
                <div className='flex items-center gap-3'>
                    <Avatar className="h-12 w-12 border border-gray-100 rounded-lg">
                        <AvatarImage src={job?.company?.logo} alt={job?.company?.name} />
                    </Avatar>
                    <div>
                        <h3 className='font-bold text-gray-900 group-hover:text-blue-600 transition-colors'>{job?.company?.name}</h3>
                        <p className='text-xs text-gray-400 font-medium'>
                            {daysAgoFunction(job?.createdAt) === 0 ? "Today" : `${daysAgoFunction(job?.createdAt)} days ago`}
                        </p>
                    </div>
                </div>
            </div>

            {/* Job Title */}
            <h2 className='text-lg font-bold text-gray-900 mb-3 line-clamp-1'>{job?.title}</h2>

            {/* Tags */}
            <div className='flex flex-wrap gap-2 mb-4'>
                <Badge className='bg-blue-50 text-blue-600 hover:bg-blue-100 border-none font-medium px-3 py-1 rounded-md'>
                    {job?.jobType}
                </Badge>
                <Badge className='bg-blue-50 text-blue-600 hover:bg-blue-100 border-none font-medium px-3 py-1 rounded-md'>
                    {job?.position} Positions
                </Badge>
                <Badge className='bg-blue-50 text-blue-600 hover:bg-blue-100 border-none font-medium px-3 py-1 rounded-md'>
                    {job?.salary} LPA
                </Badge>
            </div>

            {/* Description */}
            <p className='text-sm text-gray-500 line-clamp-3 mb-4 leading-relaxed flex-grow'>
                {job?.description}
            </p>

            {/* Footer: Location & Button */}
            <div className='mt-auto space-y-4'>
                <div className='flex items-center text-gray-400 text-sm'>
                    <MapPin className='w-4 h-4 mr-1' />
                    <span>{job?.location || "Remote"}</span>
                </div>

                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors">
                    Apply for this job
                </Button>
            </div>
        </div>
    )
}

export default LatestJobCards