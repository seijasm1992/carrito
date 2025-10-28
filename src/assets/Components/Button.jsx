import React from 'react'
import { useData } from '../Context/DataContext'
export default function Button({ item }) {
    const {functionAddItem}=useData();
    return (
        <button onClick={()=>functionAddItem(item)} className='flex items-center gap-2 bg-white rounded-full px-4 py-2 border border-[#4F1D0E] absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-10'>
            <img src="/images/icon-add-to-cart.svg" alt="" />
            <p>Add to Cart</p>
        </button>
    )
}