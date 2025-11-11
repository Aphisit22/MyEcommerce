import React from 'react'

const Footer = () => {
  return (
    <>
    <footer className='bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg mt-12'>
        <div className='container mx-auto px-4 py-8'>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-8'>
                <div>
                    <h3 className='text-xl font-bold mb-4'>🥖 ร้านขนมปังปิ้ง</h3>
                    <p className='text-orange-100'>ขนมปังปิ้งสดใหม่ทุกวัน หอมกรุบกรอบ อร่อยแบบไม่ลืม</p>
                </div>
                <div>
                    <h3 className='text-xl font-bold mb-4'>เมนู</h3>
                    <ul className='text-orange-100 space-y-2'>
                        <li><a href="#" className='hover:text-white transition-colors'>หน้าแรก</a></li>
                        <li><a href="#" className='hover:text-white transition-colors'>เมนูอาหาร</a></li>
                        <li><a href="#" className='hover:text-white transition-colors'>เกี่ยวกับเรา</a></li>
                        <li><a href="#" className='hover:text-white transition-colors'>ติดต่อเรา</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className='text-xl font-bold mb-4'>ติดต่อเรา</h3>
                    <ul className='text-orange-100 space-y-2'>
                        <li>📞 โทร: 02-123-4567</li>
                        <li>📧 อีเมล: info@breadshop.com</li>
                        <li>📍 ที่อยู่: กรุงเทพฯ</li>
                        <li>⏰ เปิด: 08:00 - 20:00 น.</li>
                    </ul>
                </div>
            </div>
            <hr className='border-orange-300 mb-6'/>
            <div className='text-center text-orange-100'>
                <p>&copy; 2025 ร้านขนมปังปิ้ง. All rights reserved.</p>
                <p className='text-sm mt-2'>ติดตามเราบน 📱 Facebook | Instagram | Line</p>
            </div>
        </div>
    </footer>
    </>
  )
}

export default Footer