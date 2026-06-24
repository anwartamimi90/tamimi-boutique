import ServiceCard from "./components/ServiceCard";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const App = () => {
  const [services, setServices] = useState([]);

  const [selectedService, setSelectedService] = useState(null);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      try {
        // 1. إرسال طلب حقيقي للسيرفر بانتظار الرد
        const response = await fetch("http://localhost:5000/services");

        // 2. تحويل البيانات القادمة من السيرفر إلى صيغة كائنات جافا سكريبت (JSON)
        const data = await response.json();

        // 3. ضخ البيانات الحقيقية داخل الـ State (ملاحظة: السيرفرات الخارجية غالباً تضع البيانات داخل كائن يسمى record)
        setServices(data);
      } catch (error) {
        // في حال انقطع الإنترنت أو حدث خطأ في السيرفر
        console.error("حدث خطأ أثناء جلب البيانات:", error);
      } finally {
        // 4. إيقاف شاشة التحميل في كل الأحوال (سواء نجح الطلب أو فشل)
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-2xl font-bold text-blue-600 animate-pulse">
          جاري تحميل البيانات ...
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gray-50 flex flex-col justify-between dir-rtl"
      dir="rtl"
    >
      {/* 1. السطر العلوي للموقع */}
      <Navbar />

      {/* الحاوية المنتصفة التي تحوي العناوين وبطاقات الخدمات */}
      <div className="p-8 flex-grow">
        <header className="text-center mb-12 mt-6">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-2">
            وكالة التميمي للحلول الرقمية
          </h1>
          <p className="text-gray-600">
            خدمات برمجية متكاملة - من الفكرة حتى تسليم المفتاح 🔑
          </p>
        </header>

        {/* شبكة عرض الخدمات */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              price={service.price}
              description={service.description}
              onOrderClick={() => setSelectedService(service)}
            />
          ))}
        </div>
      </div>

      {/* النافذة المنبثقة الذكية (تظهر فقط عند تحقق الشرط) */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-8 rounded-2xl max-w-sm w-full text-center shadow-2xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              طلب {selectedService.title}
            </h2>
            <p className="text-blue-600 font-semibold mb-4">
              السعر المتوقع: {selectedService.price} $
            </p>
            <button
              onClick={() => setSelectedService(null)}
              className="bg-red-500 text-white px-4 py-2 rounded-xl text-sm"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}

      {/* 2. تذييل الصفحة في نهاية الموقع */}
      <Footer />
    </div>
  );
};

export default App;
