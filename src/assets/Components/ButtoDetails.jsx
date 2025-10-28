import React from 'react'
import { useData } from '../Context/DataContext'
export default function Button({ item }) {
    const {functionAddItem,functionRemoveItem,itemsQuantity,items}=useData();
    return (
        <div className='flex items-center justify-between gap-2 bg-[#C83B0E] min-w-[150px] rounded-full px-4 py-2 border border-[#C83B0E] absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-10'>
          <button onClick={()=>functionRemoveItem(item)} className='hover:opacity-70 flex items-center justify-center w-5 h-5 border border-white rounded-full'><img src="/images/icon-decrement-quantity.svg" alt="" className='w-2.5 h-2.5' /></button>
          <span className='font-semibold text-white text-sm'>{items[item.name]?.quantity || 0}</span>
          <button onClick={()=>functionAddItem(item)} className='hover:opacity-70 flex items-center justify-center w-5 h-5 border border-white rounded-full'><img src="/images/icon-increment-quantity.svg" alt="" className='w-2.5 h-2.5' /></button>
        </div>
    )
}