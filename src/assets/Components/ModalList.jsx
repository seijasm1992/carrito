import React from 'react'
import { useData } from '../Context/DataContext'
import ModalTotal from './ModalTotal'
function ModalList() {

    const {totalOrder} = useData();
    const {items} = useData();
        if(totalOrder <= 0){
        return null;
    }
    if(Object.entries(items).length === 0){
        return null;
    }
    console.log(items)
    return (
        <>
        <ul className='bg-[#FCF8F5] rounded-lg p-4'>
            {Object.entries(items).map(([key, value]) => (
                <li key={key} className='flex items-center gap-4 mb-4 border-b border-[#E6E6E6] pb-4'>
                    <div className='flex items-center gap-4 w-full'>
                        <img src={value.product.image.mobile} alt={value.product.name} className='w-12 h-12 rounded-lg' />
                        <div className=''>
                            <h2 className='font-semibold text-1xl text-[#251B17]'>{value.product.name}</h2>
                            <div className='flex items-center gap-4'>
                                <p className='font-semibold text-1xl text-[#D2755D]'>{value.quantity}x</p>
                                <p className='font-normal text-sm text-[#251B17]'> ${value.product.price}</p>
                            </div>
                        </div>
                        <span className='font-semibold text-1xl ml-auto text-[#1B1311]'>{value.quantity * value.product.price}</span>
                    </div>
                </li>
               
            ))}
             <ModalTotal />
        </ul>
       
        </>
    )
}
export default ModalList