const Navbar = () => {
  return (
    <nav className="bg-white shadow-md border-b border-gray-100 py-4 px-8 flex justify-between items-center sticky top-0 z-40">
      {/* اسم البراند وجهة اليمين لأننا نستخدم dir="rtl" */}
      <div className="text-2xl font-extrabold text-blue-600 tracking-wide">
        وكالة التميمي
      </div>

      {/* روابط التنقل السريعة */}
      <div className="flex gap-6 text-gray-600 font-medium text-sm">
        <a href="#" className="hover:text-blue-600 transition-colors">
          الرئيسية
        </a>
        <a href="#" className="hover:text-blue-600 transition-colors">
          خدماتنا
        </a>
        <a href="#" className="hover:text-blue-600 transition-colors">
          من نحن
        </a>
        <a href="#" className="hover:text-blue-600 transition-colors">
          اتصل بنا
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
