import React, { useEffect } from 'react'
import Navbar from './shared/Navbar'
import BrowseMap from './BrowseMap';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';

const Browse = () => {
    const dispatch = useDispatch();
    useEffect(()=>{
        return ()=>{
            dispatch(setSearchedQuery(""));
        }
    },[])
    return (
        <div>
            <Navbar />
            <div className='max-w-7xl mx-auto my-10'>
                <h1 className='font-bold text-xl my-10'>Map-Based Job Search</h1>
                <BrowseMap />
            </div>
        </div>
    )
}

export default Browse