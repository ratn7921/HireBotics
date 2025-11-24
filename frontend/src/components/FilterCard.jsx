import React, { useEffect, useState } from 'react'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Label } from './ui/label'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'

const FilterCard = () => {
    const [selectedValue, setSelectedValue] = useState('');
    const dispatch = useDispatch();
    const { allJobs } = useSelector(store => store.job);
    const [filterData, setFilterData] = useState([]);

    useEffect(() => {
        if (allJobs.length > 0) {
            const locations = [...new Set(allJobs.map(job => job.location).filter(Boolean))];
            const titles = [...new Set(allJobs.map(job => job.title).filter(Boolean))];
            // Assuming salary is a number or string like "10-20LPA", we might want to group them or just list unique ones if few.
            // For now, let's stick to Location and Title/Role as they are most common dynamic filters.

            setFilterData([
                {
                    filterType: "Location",
                    array: locations
                },
                {
                    filterType: "Role",
                    array: titles
                },
            ]);
        }
    }, [allJobs]);

    const changeHandler = (value) => {
        setSelectedValue(value);
    }

    useEffect(() => {
        dispatch(setSearchedQuery(selectedValue));
    }, [selectedValue]);

    return (
        <div className='w-full bg-white p-3 rounded-md shadow-sm'>
            <h1 className='font-bold text-lg'>Filter Jobs</h1>
            <hr className='mt-3' />
            <RadioGroup value={selectedValue} onValueChange={changeHandler}>
                {
                    filterData.map((data, index) => (
                        <div key={index}>
                            <h1 className='font-bold text-lg my-3'>{data.filterType}</h1>
                            {
                                data.array.map((item, idx) => {
                                    const itemId = `id${index}-${idx}`
                                    return (
                                        <div className='flex items-center space-x-2 my-2' key={itemId}>
                                            <RadioGroupItem value={item} id={itemId} />
                                            <Label htmlFor={itemId}>{item}</Label>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    ))
                }
            </RadioGroup>
        </div>
    )
}

export default FilterCard