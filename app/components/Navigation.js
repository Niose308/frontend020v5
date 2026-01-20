"use client";

import Link from "next/link";
import Image from "next/image"; // ✅ ต้อง import มาถ้าใช้ Image ของ Next.js
import "./Navigation.css";

export default function Navigation() {
  return (
    
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container-fluid">

        {/* ✅ โลโก้ฝั่งซ้าย */}
        <Link href="/" className="navbar-brand d-flex align-items-center me-4">
          <Image
            src="/images/Ford_logo_flat.svg.png" // 👈 เปลี่ยน path ให้ตรงกับไฟล์ logo ที่คุณวางใน public/
            alt="Logo"
            width={100}  // ปรับขนาดตามต้องการ
            height={40}
            className="me-2"
          />
          {/* ถ้าต้องการชื่อแบรนด์อยู่ข้างโลโก้ */}
          {/* <span className="fw-bold text-white">ชื่อแบรนด์</span> */}
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item me-3">
              <Link href="/" className="nav-link custom-link">
                หน้าแรก
              </Link>
            </li>
            <li className="nav-item me-3">
              <Link href="/about" className="nav-link custom-link">
                เกี่ยวกับ
              </Link>
            </li>
            <li className="nav-item me-3">
              <Link href="/service" className="nav-link custom-link">
                บริการ
              </Link>
            </li>
            <li className="nav-item me-3">
              <Link href="/contact" className="nav-link custom-link">
                ติดต่อ
              </Link>
            </li>
          </ul>
          
          <form className="d-flex align-items-center custom-form" role="search">
            <input
              className="form-control me-2 flex-grow-1"
              type="search"
              placeholder="ค้นหา"
              aria-label="ค้นหา"
            />
            <button className="btn btn-outline-success custom-button me-2" type="submit">
              ค้นหา
            </button>

            <Link href="/LoginPage" passHref>
              <button className="btn btn-success custom-button me-2" type="button">
                เข้าสู่ระบบ
              </button>
            </Link>

            <Link href="/SginPage" passHref>
              <button className="btn btn-success custom-button" type="button">
                สมัครสมาชิก
              </button>
            </Link>
          </form>
        </div>
      </div>
    </nav>
  );
}
