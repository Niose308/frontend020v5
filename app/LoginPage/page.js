"use client"; // สำหรับ Next.js 13+

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [checked, setChecked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Checked:", checked);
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
          maxWidth: "400px",
          borderRadius: "12px",
          backgroundColor: "rgba(74, 74, 74, 0.91)",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
          color: "white", // ✅ ตัวหนังสือทั้งหมดเป็นสีขาว
        }}
      >
        <h2
          className="text-center mb-4 fw-bold"
          style={{
            color: "#2e7d32", // ✅ สีเขียว
            WebkitTextStroke: "0.8px white", // ✅ ขอบตัวอักษรสีขาว
            textShadow: "0 0 4px rgba(255,255,255,0.5)", // ✅ เพิ่มความชัด
          }}
        >
          เข้าสู่ระบบ
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label fw-semibold">
              ที่อยู่อีเมล
            </label>
            <input
              type="Text"
              className="w-100 form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                borderRadius: "8px",
                borderColor: "#4caf50",
              }}
              placeholder="กรอกอีเมลของคุณ"
            />
            <div
              id="emailHelp"
              className="form-text"
              style={{
                fontSize: "0.85rem",
                color: "white", // ✅ เปลี่ยนให้เป็นสีขาว
              }}
            >
              เราจะไม่แชร์อีเมล์ของคุณกับบุคคลอื่นใด
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="form-label fw-semibold">
              รหัสผ่าน
            </label>
            <input
              type="password"
              className="w-100 form-control"
              id="exampleInputPassword1"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                borderRadius: "8px",
                borderColor: "#4caf50",
              }}
              placeholder="กรอกรหัสผ่าน"
            />
          </div>

          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="exampleCheck1"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
            />
            <label className="form-check-label fw-semibold" htmlFor="exampleCheck1">
              ยืนยันการเข้าสู่ระบบ
            </label>
          </div>

          <button
            type="submit"
            className="btn btn-success w-100 fw-semibold"
            style={{
              borderRadius: "10px",
              padding: "10px 0",
              fontSize: "1.1rem",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 10px rgba(76,175,80,0.4)",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)";
              e.target.style.boxShadow = "0 6px 14px rgba(76,175,80,0.7)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "0 4px 10px rgba(76,175,80,0.4)";
            }}
            onMouseDown={(e) => {
              e.target.style.transform = "scale(0.95)";
              e.target.style.boxShadow = "none";
            }}
            onMouseUp={(e) => {
              e.target.style.transform = "scale(1.05)";
              e.target.style.boxShadow = "0 6px 14px rgba(76,175,80,0.7)";
            }}
          >
            เข้าสู่ระบบ
          </button>
        </form>
      </div>
    </div>
  );
}

