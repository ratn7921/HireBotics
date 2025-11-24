import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'
import { useSelector } from 'react-redux'

const AppliedJobTable = () => {
    const { allAppliedJobs } = useSelector(store => store.job);
    return (
        <div>
            <Table>
                <TableCaption className="text-gray-400">A list of your applied jobs</TableCaption>
                <TableHeader>
                    <TableRow className="border-b border-white/10 hover:bg-white/5">
                        <TableHead className="text-gray-300">Date</TableHead>
                        <TableHead className="text-gray-300">Job Role</TableHead>
                        <TableHead className="text-gray-300">Company</TableHead>
                        <TableHead className="text-right text-gray-300">Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {
                        allAppliedJobs.length <= 0 ? <span className='text-gray-400 p-4 block'>You haven't applied any job yet.</span> : allAppliedJobs.map((appliedJob) => (
                            <TableRow key={appliedJob._id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                <TableCell className="text-gray-300">{appliedJob?.createdAt?.split("T")[0]}</TableCell>
                                <TableCell className="text-white font-medium">{appliedJob.job?.title}</TableCell>
                                <TableCell className="text-gray-300">{appliedJob.job?.company?.name}</TableCell>
                                <TableCell className="text-right">
                                    <Badge className={`${appliedJob?.status === "rejected" ? 'bg-red-500/20 text-red-400 border-red-500/50' : appliedJob.status === 'pending' ? 'bg-gray-500/20 text-gray-400 border-gray-500/50' : 'bg-green-500/20 text-green-400 border-green-500/50'}`}>
                                        {appliedJob.status.toUpperCase()}
                                    </Badge>
                                </TableCell>
                            </TableRow>
                        ))
                    }
                </TableBody>
            </Table>
        </div>
    )
}

export default AppliedJobTable