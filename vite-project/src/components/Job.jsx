import React from 'react'
import { Button } from './ui/button'
import { Bookmark } from 'lucide-react'
import { AvatarImage, Avatar as AvatarComp } from './ui/avatar'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const Job = ({ job }) => {
    const navigate = useNavigate();
    const daysAgoFunction = (mongodbTime) => {
        const createdAt = new Date(mongodbTime);
        const currentTime = new Date();
        const timeDifference = currentTime - createdAt;
        return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
    }

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className='p-6 rounded-2xl shadow-sm bg-white border border-gray-100 hover:shadow-lg transition-all duration-300'
        >
            <div className='flex items-center justify-between'>
                <p className='text-xs font-medium text-gray-500 bg-gray-50 px-2 py-1 rounded-full'>
                    {daysAgoFunction(job?.createdAt) === 0 ? "Today" : `${daysAgoFunction(job?.createdAt)} days ago`}
                </p>
                <Button variant="ghost" className="rounded-full h-8 w-8 p-0 hover:bg-gray-100 text-gray-400 hover:text-gray-600">
                    <Bookmark className='w-4 h-4' />
                </Button>
            </div>

            <div className='flex items-center gap-4 my-4'>
                <Button className="p-0 border border-gray-100 rounded-xl h-12 w-12 overflow-hidden shadow-sm" variant="outline" size="icon">
                    <AvatarComp>
                        <AvatarImage src={job?.company?.logo} />
                    </AvatarComp>
                </Button>
                <div>
                    <h1 className='font-semibold text-lg text-gray-900'>{job?.company?.name}</h1>
                    <p className='text-sm text-gray-500'>India</p>
                </div>
            </div>

            <div>
                <h1 className='font-bold text-xl my-2 text-gray-900 leading-tight'>{job?.title}</h1>
                <p className='text-sm text-gray-600 line-clamp-2 leading-relaxed'>{job?.description}</p>
            </div>

            <div className='flex items-center gap-2 mt-4 flex-wrap'>
                <Badge className={'text-blue-600 font-medium bg-blue-50 hover:bg-blue-100 border-blue-100'} variant="ghost">{job?.position} Positions</Badge>
                <Badge className={'text-red-600 font-medium bg-red-50 hover:bg-red-100 border-red-100'} variant="ghost">{job?.jobType}</Badge>
                <Badge className={'text-purple-600 font-medium bg-purple-50 hover:bg-purple-100 border-purple-100'} variant="ghost">{job?.salary} LPA</Badge>
            </div>

            <div className='flex items-center gap-4 mt-6'>
                <Button onClick={() => navigate(`/description/${job?._id}`)} variant="outline" className="flex-1 border-gray-300 hover:bg-gray-50 text-gray-700">Details</Button>
                <Button className="flex-1 bg-[#1a73e8] hover:bg-[#1557b0] text-white border-none shadow-md">Save For Later</Button>
            </div>
        </motion.div>
    )
}

export default Job