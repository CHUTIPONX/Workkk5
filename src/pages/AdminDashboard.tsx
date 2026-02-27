import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  Package, 
  TrendingUp, 
  Search, 
  Bell, 
  Settings, 
  LogOut,
  Plus,
  MoreHorizontal,
  ChevronRight
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const stats = [
  { label: 'จำนวนสินค้า', value: '1,240', change: '+5.2%', icon: Package, color: 'bg-blue-50 text-blue-600' },
  { label: 'จำนวนออเดอร์', value: '458', change: '+12.4%', icon: ShoppingBag, color: 'bg-amber-50 text-amber-600' },
  { label: 'รายได้รวม', value: '฿125,000', change: '+8.1%', icon: TrendingUp, color: 'bg-emerald-50 text-emerald-600' },
];

const recentOrders = [
  { id: '#ORD-7742', customer: 'สมชาย ใจดี', date: '24 พ.ค. 2567', status: 'สำเร็จแล้ว', amount: '฿2,450.00', statusColor: 'bg-emerald-50 text-emerald-600' },
  { id: '#ORD-7741', customer: 'พรพิมล รุ่งเรือง', date: '23 พ.ค. 2567', status: 'กำลังส่ง', amount: '฿1,120.00', statusColor: 'bg-blue-50 text-blue-600' },
  { id: '#ORD-7740', customer: 'วิชัย สุขสันต์', date: '23 พ.ค. 2567', status: 'รอดำเนินการ', amount: '฿850.00', statusColor: 'bg-amber-50 text-amber-600' },
];

export const AdminDashboard = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col">
        <div className="p-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-gray-900">ระบบจัดการร้านค้า</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Main Menu</p>
          <Link to="/admin" className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-600 rounded-xl font-medium transition-all">
            <LayoutDashboard className="w-5 h-5" /> แดชบอร์ด
          </Link>
          <Link to="#" className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 rounded-xl font-medium transition-all">
            <ShoppingBag className="w-5 h-5" /> รายการสั่งซื้อ
          </Link>
          <Link to="#" className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 rounded-xl font-medium transition-all">
            <Package className="w-5 h-5" /> สินค้า
          </Link>
          <Link to="#" className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 rounded-xl font-medium transition-all">
            <Users className="w-5 h-5" /> ลูกค้า
          </Link>
        </nav>

        <div className="p-4 border-t border-gray-100 space-y-4">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl font-medium transition-all">
            <LogOut className="w-5 h-5" /> ออกจากระบบ
          </button>
          
          <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">A</div>
            <div>
              <p className="text-sm font-bold text-gray-900">Admin Panel</p>
              <p className="text-[10px] text-gray-500">ผู้ดูแลระบบร้านค้า</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-gray-100 px-8 flex items-center justify-between">
          <div className="relative w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="ค้นหาข้อมูล..."
              className="w-full pl-12 pr-4 py-2.5 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2.5 bg-gray-50 text-gray-500 hover:bg-gray-100 rounded-xl transition-all relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <button className="p-2.5 bg-gray-50 text-gray-500 hover:bg-gray-100 rounded-xl transition-all">
              <Settings className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 bg-orange-200 rounded-xl overflow-hidden">
              <img src="https://i.pravatar.cc/150?u=admin" alt="Admin" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8 space-y-8">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold text-gray-900">แดชบอร์ด</h1>
              <p className="text-sm text-gray-500">ภาพรวมสถิติและความเคลื่อนไหวของร้านค้าในปัจจุบัน</p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
              <Plus className="w-5 h-5" /> เพิ่มสินค้า
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-gray-100 space-y-6"
              >
                <div className="flex justify-between items-start">
                  <div className={`p-3 rounded-2xl ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1 text-emerald-500 text-sm font-bold">
                    <TrendingUp className="w-4 h-4" /> {stat.change}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <p className="text-4xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Recent Orders Table */}
          <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="font-bold text-gray-900">รายการสั่งซื้อล่าสุด</h2>
              <button className="text-sm font-bold text-blue-600 hover:underline">ดูทั้งหมด</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-50">
                    <th className="px-6 py-4">รหัสสั่งซื้อ</th>
                    <th className="px-6 py-4">ชื่อลูกค้า</th>
                    <th className="px-6 py-4">วันที่</th>
                    <th className="px-6 py-4">สถานะ</th>
                    <th className="px-6 py-4 text-right">ยอดรวม</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {recentOrders.map((order, idx) => (
                    <tr key={idx} className="group hover:bg-gray-50 transition-all">
                      <td className="px-6 py-4 text-sm font-bold text-gray-900">{order.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.customer}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{order.date}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${order.statusColor}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-gray-900 text-right">{order.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
