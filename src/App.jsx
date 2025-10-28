import React from 'react'
import { useData } from './assets/Context/DataContext'
import Cards from './assets/Components/Cards'
import Modal from './assets/Components/Modal'
function App() {
    const { data, loading, error,modalOpen } = useData();

  return (
    <div className="min-h-screen bg-[#FEF9F6] font-redHatText ">
      <h1 className='text-[#4F1D0E] font-bold text-[24px] mx-8 py-8'>Desserts</h1>
      <div className="container mx-auto">
        <Cards />
      </div>
      {modalOpen && <Modal />}
    </div>
  )
}

export default App
