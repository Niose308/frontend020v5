import React from "react";

export default function Footer() {
  return (
    <footer style={footerStyle}>
      <div className="container py-5">
        <div className="row">
          {/* Section */}
          <div className="col-6 col-md-2 mb-3">
            <h5 className="text-white">เมนูหลัก</h5>
            <ul className="nav flex-column">
              <li className="nav-item mb-2">
                <a href="/" className="nav-link p-0 text-light">หน้าแรก</a>
              </li>
              <li className="nav-item mb-2">
                <a href="about" className="nav-link p-0 text-light">เกี่ยวกับ</a>
              </li>
              <li className="nav-item mb-2">
                <a href="service" className="nav-link p-0 text-light">บริการ</a>
              </li>
              <li className="nav-item mb-2">
                <a href="contact" className="nav-link p-0 text-light">ติดต่อ</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-md-5 offset-md-1 mb-3">
            <form>
              <h5 className="text-white">สมัครรับจดหมายข่าวของเรา</h5>
              <p className="text-light">สรุปรายเดือนของสิ่งใหม่และน่าตื่นเต้นจากเรา.</p>
              <div className="d-flex flex-column flex-sm-row w-100 gap-2">
                <label htmlFor="newsletter1" className="visually-hidden">ที่อยู่อีเมล</label>
                <input
                  id="newsletter1"
                  type="email"
                  className="form-control"
                  placeholder="ที่อยู่อีเมล"
                />
                <button className="btn btn-success" type="button">
                  ติดตาม
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="d-flex flex-column flex-sm-row justify-content-between py-4 mt-4 border-top border-secondary">
          <p className="text-light mb-0">© 2025 บริษัท ฟอร์ด ออโต้ จำกัด.</p>
          <ul className="list-unstyled d-flex">
            <li className="ms-3">
              <a className="text-success" href="#" aria-label="Instagram">
                <svg className="bi" width={24} height={24}>
                  <use xlinkHref="#instagram" />
                </svg>
              </a>
            </li>
            <li className="ms-3">
              <a className="text-success" href="#" aria-label="Facebook">
                <svg className="bi" width={24} height={24}>
                  <use xlinkHref="#facebook" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

const footerStyle = {
  backgroundColor: "#222",
  color: "#fff",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};
