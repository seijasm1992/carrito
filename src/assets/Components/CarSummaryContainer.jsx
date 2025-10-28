import React from 'react'
import { useData } from '../Context/DataContext'
import CarListItems from './CarListItems'
import Total from './Total'
import Delivery from './Delivery'
import ButtonSubmit from './ButtonSubmit'
function CarSummaryContainer() {
  const { items, itemsQuantity } = useData();

  return (
    <div className={`relative w-full min-h-[300px] flex flex-col ${itemsQuantity === 0 ? 'items-center justify-center' : 'items-start pb-8'} bg-white shadow-sm rounded-lg mb-8`}>
      <h1 className='text-[#4F1D0E] font-bold text-[24px] absolute top-2 left-8 z-10'>
        Your Cart ({itemsQuantity})
      </h1>

      {itemsQuantity === 0 ? (
        <>
          <img
            src="/images/illustration-empty-cart.svg"
            alt=""
            className="w-[150px] h-[150px] object-cover items-center"
          />
          <p className="text-[#6F605C] font-bold text-[12px] mt-8">
            Your added items will appear here
          </p>
        </>
      ) : (
        <>
        <CarListItems />
        <Total />
        <Delivery />
        <ButtonSubmit name='Confirm Order' />
        </>
      )}
    </div>
  )
}

export default CarSummaryContainer
