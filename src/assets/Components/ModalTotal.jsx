import React from 'react'
import { useData } from '../Context/DataContext'
function ModalTotal() {
    const {totalOrder} = useData();
    return (
        <div className='flex items-center justify-between'>
            <span className='font-normal text-[#6F605C]'>Order Total</span>
            <span className='font-bold text-2xl text-[#1B1311]'>${totalOrder.toFixed(2)}</span>
        </div>
    )
}
export default ModalTotal