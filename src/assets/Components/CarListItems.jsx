import React from 'react'
import { useData } from '../Context/DataContext'

function CarListItems() {
    const { items, functionRemoveItem } = useData();
    return (
        <div className='mt-12 px-8 w-full'>
            {Object.entries(items).map(([key, value]) => (
                <div key={key} className='flex  gap-2  justify-between border-b border-[#E6E6E6] pb-4 w-full'>
                    <div className='flex flex-col   gap-2'>
                        <div>
                            <h2>{value.product.name}</h2>
                        </div>
                        <div className='flex gap-2'>
                            <span className='font-semibold text-[#B44D2D]'>{value.quantity}x</span>
                            <span>@{value.product.price}</span>
                            <span>{value.quantity * value.product.price}</span>
                        </div>
                    </div>
                    <button onClick={() => functionRemoveItem(value.product)}><img src="/images/icon-remove-item.svg" alt="" className='rounded-full p-2 border border-[#6E5C56]' /></button>
                </div>

            ))}

        </div>
    )
}

export default CarListItems