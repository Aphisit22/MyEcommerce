import React from 'react'

const Header = () => {
    return (
        <>
            <header className='bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg'>
                <div className='container mx-auto px-4 py-4'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center space-x-2'>
                            <span className='text-3xl'>🥖</span>
                            <h1 className='text-3xl font-bold'>ร้านขนมปังปิ้ง</h1>
                        </div>
                        <nav>
                            <ul className='flex space-x-8 items-center'>
                                <li>
                                    <a href="#" className='hover:text-orange-100 transition-colors duration-200 font-medium'>หน้าแรก</a>
                                </li>
                                <li>
                                    <a href="#" className='hover:text-orange-100 transition-colors duration-200 font-medium'>เมนู</a>
                                </li>
                                <li>
                                    <a href="#" className='hover:text-orange-100 transition-colors duration-200 font-medium'>เกี่ยวกับเรา</a>
                                </li>
                                <li>
                                    <a href="#" className='hover:text-orange-100 transition-colors duration-200 font-medium'>ติดต่อ</a>
                                </li>
                                <li>
                                    <a href="#" className='bg-white text-orange-600 px-4 py-2 rounded-lg font-bold hover:bg-orange-50 transition-colors duration-200'>
                                        🛒 ตะกร้า
                                    </a>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header