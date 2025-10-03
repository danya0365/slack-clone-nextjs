import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
            <span className="font-kanit text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              ChatApp
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="#features"
              className="font-kanit text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            >
              ฟีเจอร์
            </Link>
            <Link
              href="#pricing"
              className="font-kanit text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            >
              ราคา
            </Link>
            <Link
              href="#about"
              className="font-kanit text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            >
              เกี่ยวกับเรา
            </Link>
            <button className="font-kanit px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full hover:shadow-lg hover:scale-105 transition-all duration-200">
              เริ่มใช้งาน
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block">
              <span className="font-kanit px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium">
                🚀 แพลตฟอร์มแชทยุคใหม่
              </span>
            </div>
            <h1 className="font-kanit text-5xl md:text-7xl font-bold text-gray-900 dark:text-white leading-tight">
              สื่อสารกับทีม
              <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                อย่างมีประสิทธิภาพ
              </span>
            </h1>
            <p className="font-kanit text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
              แชทแบบเรียลไทม์ แชร์ไฟล์ วิดีโอคอล และทำงานร่วมกันได้อย่างราบรื่น
              ทุกที่ทุกเวลา
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="font-kanit px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-200">
                เริ่มใช้งานฟรี
              </button>
              <button className="font-kanit px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-full text-lg font-semibold border-2 border-gray-200 dark:border-gray-700 hover:border-purple-600 dark:hover:border-purple-400 hover:scale-105 transition-all duration-200">
                ดูวิดีโอ
              </button>
            </div>
            <div className="flex items-center space-x-8 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 border-2 border-white dark:border-gray-800"
                  />
                ))}
              </div>
              <div className="font-kanit">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-bold text-gray-900 dark:text-white">
                    10,000+
                  </span>{" "}
                  ผู้ใช้งานทั่วโลก
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 rounded-3xl blur-3xl opacity-20"></div>
            <div className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
              {/* Chat Preview */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-blue-400"></div>
                  <div className="flex-1">
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-2"></div>
                    <div className="h-2 bg-gray-100 dark:bg-gray-600 rounded w-32"></div>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl p-4">
                  <div className="h-3 bg-purple-200 dark:bg-purple-800 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-purple-200 dark:bg-purple-800 rounded w-1/2"></div>
                </div>
                <div className="flex items-center space-x-3 justify-end">
                  <div className="flex-1 text-right">
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-2 ml-auto"></div>
                    <div className="h-2 bg-gray-100 dark:bg-gray-600 rounded w-32 ml-auto"></div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-green-400"></div>
                </div>
                <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl p-4 ml-auto max-w-xs">
                  <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-full mb-2"></div>
                  <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-2/3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <span className="font-kanit px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium">
            ฟีเจอร์เด่น
          </span>
          <h2 className="font-kanit text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-6 mb-4">
            ทุกสิ่งที่คุณต้องการ
          </h2>
          <p className="font-kanit text-xl text-gray-600 dark:text-gray-400">
            เครื่องมือครบครันสำหรับการสื่อสารที่มีประสิทธิภาพ
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              ),
              title: "แชทเรียลไทม์",
              description:
                "ส่งข้อความได้ทันที ไม่มีดีเลย์ รองรับทั้งข้อความ รูปภาพ และไฟล์",
            },
            {
              icon: (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              ),
              title: "วิดีโอคอล",
              description:
                "ประชุมออนไลน์คุณภาพสูง แชร์หน้าจอ และบันทึกการประชุมได้",
            },
            {
              icon: (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                />
              ),
              title: "แชร์ไฟล์",
              description:
                "แชร์เอกสารและไฟล์ได้ไม่จำกัด จัดเก็บอย่างปลอดภัย",
            },
            {
              icon: (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              ),
              title: "ทีมและช่องทาง",
              description:
                "จัดระเบียบการสื่อสารด้วยช่องทางและทีมต่างๆ",
            },
            {
              icon: (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              ),
              title: "ความปลอดภัย",
              description:
                "เข้ารหัสแบบ End-to-End ข้อมูลของคุณปลอดภัยแน่นอน",
            },
            {
              icon: (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              ),
              title: "AI Assistant",
              description:
                "ผู้ช่วย AI ที่ช่วยสรุปข้อความและแนะนำสิ่งที่เป็นประโยชน์",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 hover:border-purple-600 dark:hover:border-purple-400 hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg
                  className="w-7 h-7 text-purple-600 dark:text-purple-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {feature.icon}
                </svg>
              </div>
              <h3 className="font-kanit text-xl font-bold text-gray-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="font-kanit text-gray-600 dark:text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-6 py-20 bg-white dark:bg-gray-900">
        <div className="text-center mb-16">
          <span className="font-kanit px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium">
            แพ็คเกจ
          </span>
          <h2 className="font-kanit text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-6 mb-4">
            เลือกแพ็คเกจที่เหมาะกับคุณ
          </h2>
          <p className="font-kanit text-xl text-gray-600 dark:text-gray-400">
            ราคาที่คุ้มค่า พร้อมฟีเจอร์ครบครัน
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Free Plan */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border-2 border-gray-200 dark:border-gray-700 hover:border-purple-400 dark:hover:border-purple-400 transition-all duration-200">
            <h3 className="font-kanit text-2xl font-bold text-gray-900 dark:text-white mb-2">
              ฟรี
            </h3>
            <p className="font-kanit text-gray-600 dark:text-gray-400 mb-6">
              สำหรับทีมเล็ก
            </p>
            <div className="mb-6">
              <span className="font-kanit text-5xl font-bold text-gray-900 dark:text-white">
                ฿0
              </span>
              <span className="font-kanit text-gray-600 dark:text-gray-400">
                /เดือน
              </span>
            </div>
            <button className="font-kanit w-full px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-full font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
              เริ่มใช้งาน
            </button>
            <ul className="font-kanit mt-8 space-y-4">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-600 dark:text-gray-400">ผู้ใช้งานสูงสุด 10 คน</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-600 dark:text-gray-400">พื้นที่เก็บข้อมูล 1 GB</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-600 dark:text-gray-400">แชทเรียลไทม์</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-600 dark:text-gray-400">การแชร์ไฟล์พื้นฐาน</span>
              </li>
            </ul>
          </div>

          {/* Pro Plan */}
          <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-8 border-2 border-purple-600 relative transform scale-105 shadow-2xl">
            <div className="absolute top-4 right-4">
              <span className="font-kanit px-3 py-1 bg-white text-purple-600 rounded-full text-xs font-bold">
                แนะนำ
              </span>
            </div>
            <h3 className="font-kanit text-2xl font-bold text-white mb-2">
              Pro
            </h3>
            <p className="font-kanit text-purple-100 mb-6">
              สำหรับทีมขนาดกลาง
            </p>
            <div className="mb-6">
              <span className="font-kanit text-5xl font-bold text-white">
                ฿299
              </span>
              <span className="font-kanit text-purple-100">
                /เดือน
              </span>
            </div>
            <button className="font-kanit w-full px-6 py-3 bg-white text-purple-600 rounded-full font-semibold hover:bg-purple-50 transition-colors">
              เริ่มทดลองใช้
            </button>
            <ul className="font-kanit mt-8 space-y-4">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-white mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-white">ผู้ใช้งานสูงสุด 50 คน</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-white mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-white">พื้นที่เก็บข้อมูล 100 GB</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-white mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-white">วิดีโอคอลไม่จำกัด</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-white mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-white">การแชร์หน้าจอ</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-white mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-white">AI Assistant</span>
              </li>
            </ul>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border-2 border-gray-200 dark:border-gray-700 hover:border-purple-400 dark:hover:border-purple-400 transition-all duration-200">
            <h3 className="font-kanit text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Enterprise
            </h3>
            <p className="font-kanit text-gray-600 dark:text-gray-400 mb-6">
              สำหรับองค์กรขนาดใหญ่
            </p>
            <div className="mb-6">
              <span className="font-kanit text-5xl font-bold text-gray-900 dark:text-white">
                ฿999
              </span>
              <span className="font-kanit text-gray-600 dark:text-gray-400">
                /เดือน
              </span>
            </div>
            <button className="font-kanit w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-semibold hover:shadow-lg transition-all">
              ติดต่อเรา
            </button>
            <ul className="font-kanit mt-8 space-y-4">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-600 dark:text-gray-400">ผู้ใช้งานไม่จำกัด</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-600 dark:text-gray-400">พื้นที่เก็บข้อมูลไม่จำกัด</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-600 dark:text-gray-400">ฟีเจอร์ Pro ทั้งหมด</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-600 dark:text-gray-400">การสนับสนุนแบบ 24/7</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-600 dark:text-gray-400">การปรับแต่งเฉพาะองค์กร</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-kanit px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium">
              เกี่ยวกับเรา
            </span>
            <h2 className="font-kanit text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-6 mb-4">
              พันธกิจของเรา
            </h2>
            <p className="font-kanit text-xl text-gray-600 dark:text-gray-400">
              สร้างแพลตฟอร์มการสื่อสารที่ดีที่สุดสำหรับทุกคน
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="font-kanit text-3xl font-bold text-gray-900 dark:text-white mb-4">
                เราคือใคร?
              </h3>
              <p className="font-kanit text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                ChatApp เกิดจากความตั้งใจที่จะสร้างเครื่องมือสื่อสารที่ทำให้การทำงานเป็นทีมง่ายขึ้น
                ไม่ว่าจะเป็นองค์กรขนาดเล็กหรือองค์กรขนาดใหญ่
              </p>
              <p className="font-kanit text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                เราเชื่อว่าการสื่อสารที่ดีเป็นกุญแจสำคัญในการสร้างทีมที่แข็งแกร่ง
                และเราอยากเป็นส่วนหนึ่งในความสำเร็จของคุณ
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-3xl p-12 text-center">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="font-kanit text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                    10K+
                  </div>
                  <div className="font-kanit text-gray-600 dark:text-gray-400">
                    ผู้ใช้งาน
                  </div>
                </div>
                <div>
                  <div className="font-kanit text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                    500+
                  </div>
                  <div className="font-kanit text-gray-600 dark:text-gray-400">
                    องค์กร
                  </div>
                </div>
                <div>
                  <div className="font-kanit text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                    99.9%
                  </div>
                  <div className="font-kanit text-gray-600 dark:text-gray-400">
                    Uptime
                  </div>
                </div>
                <div>
                  <div className="font-kanit text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                    24/7
                  </div>
                  <div className="font-kanit text-gray-600 dark:text-gray-400">
                    Support
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 border border-gray-200 dark:border-gray-700">
            <h3 className="font-kanit text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              ค่านิยมของเรา
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="font-kanit text-xl font-bold text-gray-900 dark:text-white mb-2">
                  รวดเร็ว
                </h4>
                <p className="font-kanit text-gray-600 dark:text-gray-400">
                  ตอบสนองทันที ไม่มีดีเลย์
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h4 className="font-kanit text-xl font-bold text-gray-900 dark:text-white mb-2">
                  ปลอดภัย
                </h4>
                <p className="font-kanit text-gray-600 dark:text-gray-400">
                  ข้อมูลของคุณได้รับการปกป้อง
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                  </svg>
                </div>
                <h4 className="font-kanit text-xl font-bold text-gray-900 dark:text-white mb-2">
                  ง่ายต่อการใช้งาน
                </h4>
                <p className="font-kanit text-gray-600 dark:text-gray-400">
                  ออกแบบให้ใช้งานง่ายที่สุด
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-10"></div>
          <div className="relative z-10">
            <h2 className="font-kanit text-4xl md:text-5xl font-bold text-white mb-6">
              พร้อมเริ่มต้นแล้วหรือยัง?
            </h2>
            <p className="font-kanit text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
              เข้าร่วมกับเราวันนี้และสัมผัสประสบการณ์การแชทที่ดีที่สุด
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="font-kanit px-8 py-4 bg-white text-purple-600 rounded-full text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-200">
                เริ่มใช้งานฟรี
              </button>
              <button className="font-kanit px-8 py-4 bg-transparent text-white rounded-full text-lg font-semibold border-2 border-white hover:bg-white hover:text-purple-600 hover:scale-105 transition-all duration-200">
                ติดต่อฝ่ายขาย
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-12 border-t border-gray-200 dark:border-gray-800">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg"></div>
            <span className="font-kanit text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              ChatApp
            </span>
          </div>
          <p className="font-kanit text-gray-600 dark:text-gray-400">
            © 2025 ChatApp. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
