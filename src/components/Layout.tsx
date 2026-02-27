import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Search, User, Menu, X, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) return null;

  const navLinks = [
    { name: 'หน้าแรก', href: '/' },
    { name: 'ร้านค้า', href: '/shop' },
    { name: 'แดชบอร์ด', href: '/admin' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">ShopModern</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-4 flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="ค้นหาสินค้า..."
                className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-4 h-4 bg-blue-600 text-white text-[10px] flex items-center justify-center rounded-full">2</span>
            </button>
            <Link 
              to="/login"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              เข้าสู่ระบบ
            </Link>
            <button 
              className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-full"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 py-4 px-4 space-y-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="ค้นหาสินค้า..."
              className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full text-sm"
            />
          </div>
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg"
              onClick={() => setIsMenuOpen(false)}
            >
              เข้าสู่ระบบ
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export const Footer = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) return null;

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">ShopModern</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              เราคือแหล่งรวมสินค้าแฟชั่นและไลฟ์สไตล์คุณภาพ มุ่งมั่นให้บริการที่ดีที่สุดแก่ลูกค้าทุกท่าน ส่งไว มั่นใจได้ของแท้
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-blue-600 hover:text-white transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-blue-600 hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-blue-600 hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">เกี่ยวกับเรา</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">เรื่องราวของเรา</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">ร่วมงานกับเรา</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">นโยบายความเป็นส่วนตัว</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">บริการลูกค้า</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">วิธีสั่งซื้อ</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">การจัดส่ง</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">การคืนสินค้า</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">ติดต่อเรา</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <Phone className="w-4 h-4 text-blue-600" />
                02-123-4567
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <Mail className="w-4 h-4 text-blue-600" />
                support@shopmodern.com
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-blue-600" />
                กรุงเทพมหานคร, ประเทศไทย
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400">
            © 2024 ShopModern. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
