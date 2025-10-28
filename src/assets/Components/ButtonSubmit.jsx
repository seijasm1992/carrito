import React from 'react'
import { useData } from '../Context/DataContext'
export default function ButtonSubmit({name, onClick}) {
    const {modalOpen,setModalOpen} = useData();
    
    const handleClick = () => {
        if(onClick) {
            onClick();
        } else {
            setModalOpen(!modalOpen);
        }
    };
    
    return (
        <>
        <div className='w-full px-8 mt-8 '>
            <button onClick={handleClick} className='w-full py-4 bg-[#C83B0E] text-white rounded-full hover:bg-[#9f2f0a] transition-colors font-semibold'>{name}</button>
        </div>
        </>
    )
}