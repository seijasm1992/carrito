import React from 'react'
import { useData } from '../Context/DataContext'
function Total() {
    const { totalOrder } = useData();
    return (
        <div className='flex justify-between items-center w-full px-8 mt-6'>
            <span className='text-[#6F605C]'>Order Total</span>
            <span className='font-bold text-3xl text-[#190A07]'>${totalOrder.toFixed(2)}</span>
        </div>
    )
}
export default Total