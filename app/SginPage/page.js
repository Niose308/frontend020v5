"use client"; // สำหรับ Next.js 13+

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from 'next/link'
import Swal from 'sweetalert2'

export default function SginPage() {
  const router = useRouter();
   
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    address: "",
    address2: "",
    city: "",
    state: "",
    zip: "",
    check: false,
  });

  
  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === "checkbox" ? checked : value,
    
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("ข้อมูลที่ส่ง:", formData);

    if (!formData.email || !formData.password) {
      alert("กรุณากรอก Email และ Password");
      return;
    }

    router.push("/sgin");
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage: `url("/images/175781-3840x2160-desktop-4k-ford-background-image.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        className="card shadow p-4"
        style={{
          width: "100%",
          maxWidth: "750px",
          borderRadius: "12px",
          backgroundColor: "rgba(74, 74, 74, 0.91)",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
          zIndex: 2,
          color: "white", // ✅ เปลี่ยนตัวหนังสือทั้งหมดให้เป็นสีขาว
        }}
      >
        <h2
          className="text-center mb-4 fw-bold"
          style={{
            color: "#2e7d32",
            WebkitTextStroke: "0.8px white", // ✅ เพิ่มขอบสีขาว
            textShadow: "0 0 4px rgba(255,255,255,0.5)", // ✅ เพิ่มความคมชัด
          }}
        >
          สมัครสมาชิก
        </h2>

        <form className="row g-3" onSubmit={handleSubmit}>
          {/* Email & Password */}
          <div className="col-md-6">
            <label htmlFor="email" className="form-label fw-semibold">
              อีเมล
            </label>
            <input
              type="email"
              className="w-100 form-control rounded-3 border-success"
              id="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              required
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="password" className="form-label fw-semibold">
              รหัสผ่าน
            </label>
            <input
              type="password"
              className="w-100 form-control rounded-3 border-success"
              id="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="********"
              required
            />
          </div>

          {/* ที่อยู่ */}
          <div className="col-12">
            <label htmlFor="address" className="form-label fw-semibold">
              ที่อยู่
            </label>
            <input
              type="text"
              className="w-100 form-control rounded-3 border-success"
              id="address"
              placeholder="ถนน, ตำบล"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12">
            <label htmlFor="address2" className="form-label fw-semibold">
              ที่อยู่ 2
            </label>
            <input
              type="text"
              className="w-100 form-control rounded-3 border-success"
              id="address2"
              placeholder="ที่พัก, ห้องทำงาน"
              value={formData.address2}
              onChange={handleChange}
            />
          </div>

          {/* เมือง จังหวัด ไปรษณีย์ */}
          <div className="col-md-6">
            <label htmlFor="city" className="form-label fw-semibold">
              เมือง
            </label>
            <input
              type="text"
              className="form-control rounded-3 border-success"
              id="city"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-2">
            <label htmlFor="state" className="form-label fw-semibold">
              จังหวัด
            </label>
            <select
              id="state"
              className="form-select border-success rounded-3 shadow-sm"
              style={{
                padding: "7px",
                fontSize: "1rem",
                borderWidth: "2px",
                width: "100%",
              }}
              value={formData.state}
              onChange={handleChange}
              required
            >
              <option value="">เลือก...</option>
              <option value="กรุงเทพมหานคร">กรุงเทพมหานคร</option>
              <option value="เชียงใหม่">เชียงใหม่</option>
              <option value="ภูเก็ต">ภูเก็ต</option>
            </select>
          </div>

          <div className="col-md-2">
            <label htmlFor="zip" className="form-label fw-semibold">
              รหัสไปรษณีย์
            </label>
            <input
              type="text"
              className="w-100 form-control rounded-3 border-success"
              id="zip"
              value={formData.zip}
              onChange={handleChange}
              required
            />
          </div>

          {/* Checkbox */}
          <div className="col-12">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="check"
                checked={formData.check}
                onChange={handleChange}
              />
              <label className="form-check-label fw-semibold" htmlFor="check">
                ยืนยันการสมัครสมาชิก
              </label>
            </div>
          </div>

          {/* ปุ่มสมัคร */}
          <div className="col-12">
            <button
              type="submit"
              className="btn btn-success w-100 fw-semibold"
              style={{
                borderRadius: "10px",
                padding: "12px",
                fontSize: "1.1rem",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 10px rgba(76,175,80,0.4)",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "scale(1.03)";
                e.target.style.boxShadow = "0 6px 14px rgba(76,175,80,0.6)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "scale(1)";
                e.target.style.boxShadow = "0 4px 10px rgba(76,175,80,0.4)";
              }}
            >
              สมัครสมาชิก
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
