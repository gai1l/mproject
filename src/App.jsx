import React, { useState } from "react";

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `ส่งข้อมูลเรียบร้อยแล้ว!\nชื่อ: ${formData.name}\nอีเมล/เบอร์: ${formData.email}\nข้อความ:\n${formData.message}`
    );
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <img src="/logo.png" alt="Esarn.com" className="h-16 md:h-20" />
          <div className="hidden md:flex space-x-10 text-lg font-semibold text-gray-700">
            <a href="#home" className="hover:text-emerald-600 transition">หน้าหลัก</a>
            <a href="#about" className="hover:text-emerald-600 transition">เกี่ยวกับเรา</a>
            <a href="#process" className="hover:text-emerald-600 transition">กระบวนการทำงาน</a>
            <a href="#services" className="hover:text-emerald-600 transition">บริการ</a>
            <a href="#contact" className="hover:text-emerald-600 transition">ติดต่อเรา</a>
          </div>
          <a href="#contact" className="bg-emerald-600 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-700 transition shadow-lg">
            ปรึกษาฟรี
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <img
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop"
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            พัฒนาเว็บไซต์และระบบดิจิทัล<br />เพื่อธุรกิจอีสานที่เติบโตยั่งยืน
          </h1>
          <a href="#contact" className="inline-block bg-emerald-600 text-white px-14 py-6 rounded-full text-2xl font-bold shadow-2xl hover:bg-emerald-700 transition transform hover:scale-105">
            ปรึกษาฟรีทันที
          </a>
        </div>
      </section>

      {/* กระบวนการทำงาน */}
      <section id="process" className="py-32 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-emerald-700 text-center mb-20">
            กระบวนการทำงานของเรา
          </h2>

          <div className="grid md:grid-cols-4 gap-10 relative">
            <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 -z-10"></div>

            {[
              { step: "1", title: "การวิเคราะห์เชิงลึก", desc: "รับฟังความท้าทาย ปัญหาทางธุรกิจ และกำหนดเป้าหมายโครงการที่ชัดเจนที่สุด" },
              { step: "2", title: "ออกแบบและวางแผน", desc: "นำเสนอโครงร่าง UX/UI และแผนการพัฒนาระบบ พร้อมประเมินงบประมาณที่โปร่งใส" },
              { step: "3", title: "พัฒนาและทดสอบ", desc: "พัฒนาด้วยเทคโนโลยีที่ทันสมัย พร้อมทดสอบระบบอย่างเข้มงวดในทุกขั้นตอนก่อนส่งมอบงาน" },
              { step: "4", title: "ส่งมอบและให้คำปรึกษา", desc: "ส่งมอบงานที่สมบูรณ์ สอนการใช้งาน และพร้อมดูแลรักษาระบบอย่างต่อเนื่อง" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-3xl shadow-xl p-10 text-center border border-emerald-100 hover:shadow-2xl hover:-translate-y-4 transition-all duration-500">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-xl">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-emerald-700 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-32 bg-gradient-to-br from-gray-50 to-emerald-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="bg-white rounded-3xl shadow-2xl p-12 md:p-20 border border-emerald-100">
            <h2 className="text-4xl md:text-5xl font-black text-emerald-700 mb-10">เกี่ยวกับ Esarn.com</h2>
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
              เราเป็นบริษัทพัฒนาเว็บไซต์และระบบดิจิทัลที่ก่อตั้งโดยคนอีสาน<br />
              ด้วยประสบการณ์กว่า <span className="text-emerald-600 font-bold">12 ปี</span> และผลงานจริงมากกว่า <span className="text-emerald-600 font-bold">300 โครงการ</span>
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-emerald-700 text-center mb-20">บริการของเรา</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { title: "ออกแบบและจัดทำเว็บไซต์", desc: "เว็บบริษัท, ร้านค้าออนไลน์, โรงแรม, โรงเรียน, หน่วยงานราชการ\nปรับแต่งตามความต้องการ 100% รองรับมือถือ โหลดไว สวยงาม" },
              { title: "พัฒนาระบบบริหารจัดการ", desc: "ระบบ POS, ระบบสต็อก, ระบบบัญชี, ระบบบุคคล (HR), ระบบอนุมัติเอกสาร\nเขียนโปรแกรมใหม่ทั้งหมดตามความต้องการจริงของธุรกิจ" },
              { title: "แอปพลิเคชัน & บริการดิจิทัล", desc: "Mobile App iOS/Android, ระบบ E-Learning, SEO, จดโดเมน+โฮสติ้ง\nดูแลเว็บไซต์รายปี ครบจบในที่เดียว" },
            ].map((service, i) => (
              <div key={i} className="bg-white rounded-3xl shadow-xl p-10 border border-emerald-100 hover:shadow-2xl hover:-translate-y-4 transition-all duration-300 text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-emerald-800 mb-6">{service.title}</h3>
                <p className="text-gray-700 whitespace-pre-line leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact + Google Maps ใหม่ล่าสุด */}
      <section id="contact" className="py-32 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-emerald-700 text-center mb-16">
            ติดต่อเรา
          </h2>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Google Maps */}
            <div className="order-2 lg:order-1">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-emerald-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3828.3758885495205!2d102.823567375873!3d16.474389984246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31228a8e95f8d5a9%3A0x8c8f8f8f8f8f8f8f!2z4Liq4Liz4LiZ4Lix4LiB4Liy4Lij4LmM4LiB4LiZ4LmB4LiB4Liy4Lir4LmA4LiX4Li1!5e0!3m2!1sth!2sth!4v1701234567890"
                  width="100%"
                  height="500"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Esarn.com Location"
                  className="rounded-3xl"
                ></iframe>
              </div>

              {/* ข้อมูลติดต่อ */}
              <div className="mt-8 bg-white rounded-3xl shadow-xl p-8 border border-emerald-100">
                <div className="space-y-5 text-lg">
                  <p className="flex items-center gap-4"><strong className="text-emerald-600">ที่อยู่:</strong> ชั้น 2 อาคารอุทยานวิทยาศาสตร์ มหาวิทยาลัยขอนแก่น</p>
                  <p className="flex items-center gap-4"><strong className="text-emerald-600">โทร:</strong> 094-264-6926</p>
                  <p className="flex items-center gap-4"><strong className="text-emerald-600">อีเมล:</strong> webmaster@esarn.com</p>
                  <p className="flex items-center gap-4"><strong className="text-emerald-600">Line ID:</strong> @esarn</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="order-1 lg:order-2">
              <div className="bg-white rounded-3xl shadow-2xl p-10 md:p-12 border border-emerald-100">
                <h3 className="text-3xl font-bold text-emerald-700 mb-8 text-center">
                  ส่งข้อความถึงเรา
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <input
                    type="text"
                    placeholder="ชื่อ-นามสกุล *"
                    required
                    className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-emerald-500 transition"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="อีเมล หรือ เบอร์โทร *"
                    required
                    className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-emerald-500 transition"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  <textarea
                    rows="6"
                    placeholder="อยากได้เว็บ/ระบบแบบไหน? หรือมีคำถามอะไร บอกมาได้เลยครับ..."
                    required
                    className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-emerald-500 transition resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-5 rounded-xl text-xl font-bold hover:from-emerald-700 hover:to-teal-700 transition transform hover:scale-105 shadow-xl"
                  >
                    ส่งข้อความทันที
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-emerald-800 to-teal-800 text-white py-16 text-center">
        <img src="/logo.png" alt="Esarn.com" className="h-24 mx-auto mb-6 drop-shadow-lg" />
        <p className="text-xl">© 2025 Esarn.com Co., Ltd. สงวนลิขสิทธิ์ทุกประการ</p>
      </footer>
    </>
  );
}