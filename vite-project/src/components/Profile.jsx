import React, { useState } from 'react'
import Navbar from './shared/Navbar'
import { Avatar, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Contact, Mail, Pen } from 'lucide-react'
import { Badge } from './ui/badge'
import { Label } from './ui/label'
import AppliedJobTable from './AppliedJobTable'
import UpdateProfileDialog from './UpdateProfileDialog'
import { useSelector } from 'react-redux'
import useGetAppliedJobs from '@/hooks/useGetAppliedJobs'

const isResume = true;

const Profile = () => {
    useGetAppliedJobs();
    const [open, setOpen] = useState(false);
    const { user } = useSelector(store => store.auth);

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <div className='max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-2xl my-5 p-8 backdrop-blur-md shadow-xl'>
                <div className='flex justify-between'>
                    <div className='flex items-center gap-4'>
                        <Avatar className="h-24 w-24 border-2 border-white/20">
                            <AvatarImage src={user?.profile?.profilePhoto || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user?.fullname || "User")} alt="profile" />
                        </Avatar>
                        <div>
                            <h1 className='font-bold text-2xl text-white'>{user?.fullname}</h1>
                            <p className='text-gray-400'>{user?.profile?.bio}</p>
                        </div>
                    </div>
                    <Button onClick={() => setOpen(true)} className="text-right bg-transparent hover:bg-white/10 border border-white/20 text-white" variant="outline"><Pen className='w-4 h-4' /></Button>
                </div>
                <div className='my-5 text-gray-300'>
                    <div className='flex items-center gap-3 my-2'>
                        <Mail className='w-4 h-4 text-purple-400' />
                        <span>{user?.email}</span>
                    </div>
                    <div className='flex items-center gap-3 my-2'>
                        <Contact className='w-4 h-4 text-purple-400' />
                        <span>{user?.phoneNumber}</span>
                    </div>
                </div>
                <div className='my-5'>
                    <h1 className='font-bold text-lg text-white mb-2'>Skills</h1>
                    <div className='flex items-center gap-2 flex-wrap'>
                        {
                            user?.profile?.skills?.length ? user?.profile?.skills.map((item, index) => <Badge key={index} className="bg-purple-500/20 text-purple-300 hover:bg-purple-500/30 border-purple-500/50">{item}</Badge>) : <span className='text-gray-500'>NA</span>
                        }
                    </div>
                </div>
                <div className='grid w-full max-w-sm items-center gap-1.5'>
                    <Label className="text-md font-bold text-white">Resume</Label>
                    {
                        isResume ? <a target='_blank' href={user?.profile?.resume} className='text-blue-400 w-full hover:underline cursor-pointer hover:text-blue-300 transition-colors'>{user?.profile?.resumeOriginalName}</a> : <span className='text-gray-500'>NA</span>
                    }
                </div>
            </div>
            <div className='max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-xl mb-10'>
                <h1 className='font-bold text-xl text-white my-5'>Applied Jobs</h1>
                <AppliedJobTable />
            </div>
            <UpdateProfileDialog open={open} setOpen={setOpen} />
        </div>
    )
}

export default Profile