export default function Home() {
  return (
    <main className="min-h-screen p-4">
      <h1 className="text-3xl font-bold text-deep-navy text-center mb-8">
        باب رزق | شغل حقيقي، فرص حقيقية
      </h1>
      <p className="text-center text-gray-600 mb-12">
        منصة توظيف مصرية تربط الباحثين عن عمل بالشركات والمصانع والمطاعم والمؤسسات.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
        <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
          <h3 className="font-bold text-primary-blue mb-2">تسجيل باحث عن عمل</h3>
          <p className="text-sm text-gray-600">إنشاء حساب والبحث عن وظائف</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
          <h3 className="font-bold text-primary-blue mb-2">تسجيل شركة</h3>
          <p className="text-sm text-gray-600">نشر وظائف وإدارة المتقدمين</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
          <h3 className="font-bold text-primary-blue mb-2">لوحة الإدارة</h3>
          <p className="text-sm text-gray-600">إشراف كامل على المنصة</p>
        </div>
      </div>
    </main>
  );
}