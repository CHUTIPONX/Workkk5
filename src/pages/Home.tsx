import React from 'react';
import { motion } from 'motion/react';
import { Truck, ShieldCheck, Headphones, CreditCard, Heart, ShoppingCart as CartIcon, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  { icon: Truck, title: 'ส่งฟรีทั่วไทย', color: 'text-blue-600' },
  { icon: ShieldCheck, title: 'ของแท้ 100%', color: 'text-cyan-500' },
  { icon: Headphones, title: 'บริการ 24 ชม.', color: 'text-indigo-500' },
  { icon: CreditCard, title: 'ผ่อนชำระ 0%', color: 'text-blue-400' },
];

const products = [
  {
    id: 1,
    name: 'เสื้อยืดคอกลม Premium Cotton',
    description: 'สีขาวสะอาดตา ใส่สบาย',
    price: 290,
    image: 'https://picsum.photos/seed/shirt/400/500',
    tag: null,
  },
  {
    id: 2,
    name: 'กางเกงยีนส์ Slim Fit',
    description: 'ผ้ายืดหยุ่น ทรงสวยทันสมัย',
    price: 990,
    image: 'https://picsum.photos/seed/jeans/400/500',
    tag: 'HOT',
  },
  {
    id: 3,
    name: 'รองเท้าผ้าใบ Street Style',
    description: 'เบาสบาย พร้อมลุยทุกสถานการณ์',
    price: 1500,
    image: 'https://picsum.photos/seed/shoes/400/500',
    tag: null,
  },
  {
    id: 4,
    name: 'กระเป๋าเป้กันน้ำ Urban Pack',
    description: 'ช่องใส่โน้ตบุ๊ก 15 นิ้ว',
    price: 850,
    image: 'https://picsum.photos/seed/bag/400/500',
    tag: null,
  },
];

export const Home = () => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/hero/1920/1080" 
            alt="Hero" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        </div>
        
        <div className="relative h-full max-w-7xl mx-auto px-4 flex flex-col items-center justify-center text-center text-white space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tight"
          >
            ค้นพบสินค้าที่คุณรัก
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-200 max-w-2xl"
          >
            รวมสินค้าคุณภาพเยี่ยมจากแบรนด์ชั้นนำในราคาที่คุณพอใจ พร้อมโปรโมชั่นพิเศษทุกสัปดาห์
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Link 
              to="/shop"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all transform hover:scale-105 shadow-lg shadow-blue-600/20"
            >
              ช้อปเลย
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl border border-gray-100 flex flex-col items-center text-center space-y-4 hover:shadow-xl hover:shadow-gray-200/50 transition-all cursor-default"
            >
              <div className={feature.color}>
                <feature.icon className="w-8 h-8" />
              </div>
              <span className="text-sm font-bold text-gray-900">{feature.title}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recommended Products */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <div className="w-8 h-1 bg-blue-600 rounded-full" />
            <h2 className="text-2xl font-bold text-gray-900">สินค้าแนะนำ</h2>
          </div>
          <Link to="/shop" className="text-sm font-medium text-blue-600 hover:underline flex items-center gap-1">
            ดูทั้งหมด <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                {product.tag && (
                  <span className="absolute top-4 left-4 px-3 py-1 bg-red-500 text-white text-[10px] font-bold rounded-full">
                    {product.tag}
                  </span>
                )}
                <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-md rounded-full text-gray-400 hover:text-red-500 transition-colors">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{product.name}</h3>
                  <p className="text-xs text-gray-500 mt-1">{product.description}</p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-900">฿{product.price.toLocaleString()}</span>
                  <Link 
                    to="/checkout"
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-900 text-xs font-bold rounded-lg hover:bg-blue-600 hover:text-white transition-all"
                  >
                    <CartIcon className="w-3 h-3" /> เพิ่มลงตะกร้า
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-blue-50 rounded-[2rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-900">รับส่วนลดพิเศษ 10%</h2>
            <p className="text-gray-600">สมัครรับข่าวสารและโปรโมชั่นล่าสุดก่อนใคร</p>
          </div>
          <div className="w-full max-w-md flex gap-2">
            <input 
              type="email" 
              placeholder="อีเมลของคุณ"
              className="flex-1 px-6 py-4 bg-white border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 transition-all"
            />
            <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
              ติดตาม
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
