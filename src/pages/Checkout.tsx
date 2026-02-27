import React from 'react';
import { motion } from 'motion/react';
import { 
  ChevronLeft, 
  Search, 
  Bell, 
  ShoppingBag, 
  MapPin, 
  Phone, 
  CreditCard, 
  QrCode, 
  Truck,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const cartItems = [
  { id: 1, name: 'นาฬิกามินิมอล รุ่น Smart-X', quantity: 1, price: 1290, image: 'https://picsum.photos/seed/watch/200/200' },
  { id: 2, name: 'หูฟังตัดเสียงรบกวน Wireless Pro', quantity: 1, price: 3500, image: 'https://picsum.photos/seed/headphone/200/200' },
];

export const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = React.useState('qr');

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Mini Nav */}
      <div className="bg-white border-b border-gray-100 h-16 flex items-center px-8">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">ThaiShop</span>
            </Link>
            <div className="hidden md:relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="ค้นหาสินค้า" className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full text-sm" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
              <Link to="/">หน้าแรก</Link>
              <Link to="#">หมวดหมู่</Link>
              <Link to="#">โปรโมชั่น</Link>
            </nav>
            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full"><ShoppingBag className="w-5 h-5" /></button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </button>
              <div className="w-8 h-8 bg-orange-200 rounded-full overflow-hidden border-2 border-white shadow-sm">
                <img src="https://i.pravatar.cc/150?u=user" alt="User" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-8">
          <Link to="/" className="hover:text-blue-600">หน้าแรก</Link>
          <ChevronLeft className="w-3 h-3 rotate-180" />
          <Link to="#" className="hover:text-blue-600">รถเข็น</Link>
          <ChevronLeft className="w-3 h-3 rotate-180" />
          <span className="text-blue-600 font-bold">ชำระเงิน</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Forms */}
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-3xl border border-gray-100 space-y-8"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold">1</div>
                <h2 className="text-xl font-bold text-gray-900">ข้อมูลการจัดส่ง</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">ชื่อ</label>
                  <input type="text" placeholder="กรอกชื่อ" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">นามสกุล</label>
                  <input type="text" placeholder="กรอกนามสกุล" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-gray-700">เบอร์โทรศัพท์</label>
                  <input type="text" placeholder="08X-XXX-XXXX" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                  <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> กรุณาระบุเบอร์โทรศัพท์ที่ถูกต้อง</p>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-gray-700">ที่อยู่สำหรับจัดส่ง</label>
                  <textarea rows={3} placeholder="บ้านเลขที่, ถนน, แขวง/ตำบล..." className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">จังหวัด</label>
                  <select className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all">
                    <option>กรุงเทพมหานคร</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">รหัสไปรษณีย์</label>
                  <input type="text" placeholder="XXXXX" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
              </div>
            </motion.div>

            {/* Payment Method */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-3xl border border-gray-100 space-y-8"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold">2</div>
                <h2 className="text-xl font-bold text-gray-900">วิธีการชำระเงิน</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button 
                  onClick={() => setPaymentMethod('qr')}
                  className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${paymentMethod === 'qr' ? 'border-blue-600 bg-blue-50/50' : 'border-gray-100 hover:border-blue-200'}`}
                >
                  <div className={`p-3 rounded-xl ${paymentMethod === 'qr' ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-400'}`}>
                    <QrCode className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold">Thai QR Payment</span>
                </button>
                <button 
                  onClick={() => setPaymentMethod('card')}
                  className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${paymentMethod === 'card' ? 'border-blue-600 bg-blue-50/50' : 'border-gray-100 hover:border-blue-200'}`}
                >
                  <div className={`p-3 rounded-xl ${paymentMethod === 'card' ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-400'}`}>
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold">บัตรเครดิต/เดบิต</span>
                </button>
                <button 
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${paymentMethod === 'cod' ? 'border-blue-600 bg-blue-50/50' : 'border-gray-100 hover:border-blue-200'}`}
                >
                  <div className={`p-3 rounded-xl ${paymentMethod === 'cod' ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-400'}`}>
                    <Truck className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold">ชำระเงินปลายทาง</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Summary */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 rounded-3xl border border-gray-100 space-y-8 sticky top-24"
            >
              <h2 className="text-xl font-bold text-gray-900">สรุปคำสั่งซื้อ</h2>
              
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-bold text-gray-900 line-clamp-1">{item.name}</p>
                      <p className="text-xs text-gray-500">จำนวน: {item.quantity}</p>
                      <p className="text-sm font-bold text-blue-600">฿{item.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-gray-100 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">ยอดรวมสินค้า</span>
                  <span className="font-bold text-gray-900">฿4,790.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">ค่าจัดส่ง</span>
                  <span className="font-bold text-emerald-500">ฟรี</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">ส่วนลด</span>
                  <span className="font-bold text-red-500">-฿90.00</span>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 flex justify-between items-end">
                <span className="text-sm font-bold text-gray-900">ยอดชำระสุทธิ</span>
                <span className="text-2xl font-bold text-blue-600">฿4,700.00</span>
              </div>

              <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
                ยืนยันการสั่งซื้อ
              </button>

              <p className="text-[10px] text-center text-gray-400">
                การคลิกยืนยัน แสดงว่าคุณยอมรับข้อกำหนดและเงื่อนไขการใช้บริการ
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
