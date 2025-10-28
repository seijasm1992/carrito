import React from 'react'
import { useData } from '../Context/DataContext'
import Button from './Button'
import CarSummaryContainer from './CarSummaryContainer'
import ButtoDetails from './ButtoDetails'

function Cards() {
    const { data,items  } = useData();
    if (!data) return null;
    
    return (
        <ul className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mx-8 '>
            {data.map((item, index) => (
                <li key={index} >
                    <div className='relative'>
                        <img src={item.image.mobile} alt={item.name} className='w-full h-auto rounded-lg overflow-hidden relative' />
                       {items[item.name]?.quantity > 0 ? <ButtoDetails item={item} /> : <Button item={item} />}
                    </div>
                    <h2 className='mt-8'>{item.name}</h2>
                    <p>${item.price.toFixed(2)}</p>
                </li>
            ))}
            <CarSummaryContainer />
        </ul>
    )
}

export default Cards
