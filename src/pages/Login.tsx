import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Mail, Lock, Eye, EyeOff, CheckCircle2, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Login = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLogin, setIsLogin] = React.useState(true);
  const [showSuccess, setShowSuccess] = React.useState(true);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-5xl bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200/50 overflow-hidden flex flex-col md:flex-row min-h-[700px]"
      >
        {/* Left Side - Branding */}
        <div className="md:w-[45%] bg-blue-600 p-12 flex flex-col justify-between relative overflow-hidden">
          {/* Decorative dots */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <Link to="/" className="flex items-center gap-2 text-white relative z-10">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold">SHOPNAME</span>
          </Link>

          <div className="space-y-8 relative z-10">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center mx-auto md:mx-0">
              <ShoppingBag className="w-10 h-10 text-white" />
            </div>
            <div className="space-y-4 text-center md:text-left">
              <h2 className="text-4xl font-bold text-white leading-tight">ยินดีต้อนรับกลับมา</h2>
              <p className="text-blue-100 text-lg">เพลิดเพลินกับการช้อปปิ้งสินค้าคุณภาพระดับพรีเมียมในราคาที่ดีที่สุด</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl relative z-10">
            <p className="text-sm text-blue-50 italic">
              "ระบบจัดการสินค้าที่ง่ายและรวดเร็วที่สุดที่เคยใช้มา ทำให้การช้อปปิ้งเป็นเรื่องสนุก"
            </p>
            <p className="text-xs text-blue-200 mt-4">— ลูกค้าประจำของเรา</p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 p-8 md:p-16 space-y-8 relative">
          {/* Success Alert */}
          {showSuccess && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <div className="text-sm">
                  <p className="font-bold text-emerald-900">สมัครสมาชิกสำเร็จ!</p>
                  <p className="text-emerald-700">คุณสามารถเข้าสู่ระบบด้วยบัญชีใหม่ได้ทันที</p>
                </div>
              </div>
              <button onClick={() => setShowSuccess(false)} className="text-emerald-400 hover:text-emerald-600">
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          <div className="flex border-b border-gray-100">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 pb-4 text-sm font-bold transition-all relative ${isLogin ? 'text-blue-600' : 'text-gray-400'}`}
            >
              เข้าสู่ระบบ
              {isLogin && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />}
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 pb-4 text-sm font-bold transition-all relative ${!isLogin ? 'text-blue-600' : 'text-gray-400'}`}
            >
              สมัครสมาชิก
              {!isLogin && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />}
            </button>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-gray-900">เข้าสู่ระบบของคุณ</h3>
              <p className="text-sm text-gray-500">กรอกข้อมูลด้านล่างเพื่อเข้าถึงบัญชีของคุณ</p>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">อีเมล</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="email" 
                    placeholder="user@example.com"
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-gray-700">รหัสผ่าน</label>
                  <button type="button" className="text-xs font-medium text-blue-600 hover:underline">ลืมรหัสผ่าน?</button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <label htmlFor="remember" className="text-sm text-gray-600">จดจำฉันในครั้งถัดไป</label>
              </div>

              <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                กำลังเข้าสู่ระบบ...
              </button>
            </form>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-4 text-gray-400">หรือเข้าสู่ระบบด้วย</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all">
                <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" />
                <span className="text-sm font-medium">Google</span>
              </button>
              <button className="flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all">
                <img src="https://www.facebook.com/favicon.ico" className="w-4 h-4" alt="Facebook" />
                <span className="text-sm font-medium">Facebook</span>
              </button>
            </div>

            <p className="text-center text-sm text-gray-500">
              ยังไม่มีบัญชีผู้ใช้งาน? <button onClick={() => setIsLogin(false)} className="text-blue-600 font-bold hover:underline">สมัครสมาชิกที่นี่</button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
