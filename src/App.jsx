import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import breads from './data/breads'

const App = () => {

    return (
        <>
            <div className='min-h-screen flex flex-col bg-gradient-to-b from-orange-50 to-amber-50'>
                <Header />

                <main className='flex-grow py-12 px-4'>
                    <div className='max-w-7xl mx-auto'>
                        <div className='text-center mb-12'>
                            <h1 className='text-4xl font-bold text-orange-800 mb-3'>🥖 ร้านขนมปังปิ้งยอดนิยม</h1>
                            <p className='text-lg text-orange-600'>ขนมปังปิ้งสดใหม่ทุกวัน หอมกรุบกรอบ อร่อยแบบไม่ลืม</p>
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                            {breads.map((bread) => (
                                <div
                                    key={bread.id}
                                    className='bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group cursor-pointer'>
                                    <div className='bg-gradient-to-r from-orange-200 to-amber-200 p-8 text-center overflow-hidden h-48 flex items-center justify-center'>
                                        <img 
                                            src={bread.image} 
                                            alt={bread.name}
                                            className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-300'
                                        />
                                    </div>
                                    <div className='p-4'>
                                        <h3 className='text-lg font-bold text-gray-800 mb-2'>{bread.name}</h3>
                                        <p className='text-sm text-gray-600 mb-4 h-10 overflow-hidden'>{bread.description}</p>
                                        <div className='flex items-center justify-between'>
                                            <span className='text-2xl font-bold text-orange-600'>฿{bread.price}</span>
                                            <button className='bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-200'>
                                                เพิ่มลงตะกร้า
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>

                <Footer />
            </div>
        </>
    )
}

export default App