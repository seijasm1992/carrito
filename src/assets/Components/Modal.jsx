import React, { useEffect } from 'react'
import { useData } from '../Context/DataContext'
import ModalList from './ModalList'
import ButtonSubmit from './ButtonSubmit'
function Modal() {

    const {modalOpen, setModalOpen, startNewOrder} = useData();
    
    useEffect(() => {
        if (modalOpen) {
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [modalOpen]);
    return (
        <div className={`fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center justify-center z-50 ${modalOpen ? 'block' : 'hidden'}`}>
            <div className='bg-white p-8 rounded-lg shadow-lg max-h-[90vh] w-[500px] overflow-y-auto'>
                <img src="/images/icon-order-confirmed.svg" alt="" />
                <h2 className='text-2xl font-bold '>Order Confirmed</h2>
                <p className='mb-4'>We hope you enjoy your food!</p>
                <ModalList />
                <ButtonSubmit name='Start New Order' onClick={startNewOrder} />

            </div>
        </div>
    )
}

export default Modal