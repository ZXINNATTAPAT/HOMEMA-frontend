import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Mainpages.css";

const categories = [
  { name: "ระบบน้ำ", image: require("../Photo/s2.jpg"), hint: "ปั๊มน้ำ ท่อตัน น้ำรั่ว" },
  { name: "ระบบไฟ", image: require("../Photo/s3.jpg"), hint: "ปลั๊ก หลอดไฟ สายไฟ" },
  { name: "เครื่องใช้ไฟฟ้า", image: require("../Photo/s4.jpg"), hint: "แอร์ เครื่องซักผ้า" },
  { name: "โครงสร้าง", image: require("../Photo/s5.jpg"), hint: "หลังคา ประตู ผนัง" },
  { name: "บริการและซ่อมบำรุง", image: require("../Photo/s6.jpg"), hint: "ทำความสะอาด กำจัดแมลง" },
  { name: "เบ็ดเตล็ด", image: require("../Photo/s7.jpg"), hint: "เฟอร์นิเจอร์ กล้องวงจรปิด" },
];

const popularServices = [
  { image: require("../Photo/s3.jpg"), name: "ล้างแอร์", price: "฿650" },
  { image: require("../Photo/s4.jpg"), name: "ล้างเครื่องซักผ้า", price: "฿890" },
  { image: require("../Photo/s5.jpg"), name: "กำจัดไรฝุ่นบนที่นอน-โซฟา", price: "฿1390" },
  { image: require("../Photo/s2.jpg"), name: "ฉีดพ่นน้ำยาฆ่าเชื้อ", price: "฿1990" },
];

const reasons = [
  {
    icon: "fa-solid fa-user-check",
    title: "ช่างที่คัดแล้ว",
    detail: "เน้นช่างมืออาชีพ และตรวจว่าไม่มีประวัติอาชญากรรมก่อนรับงาน",
  },
  {
    icon: "fa-solid fa-comments",
    title: "คุยงานได้ตรง",
    detail: "แจ้งอาการ ที่อยู่ และวันเวลาที่สะดวก แล้วให้ช่างรับงานจากระบบ",
  },
  {
    icon: "fa-solid fa-clipboard-check",
    title: "ติดตามสถานะได้",
    detail: "ดูรายการงานของตัวเองได้หลังแจ้งงาน ไม่ต้องเดาว่าถึงคิวหรือยัง",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "มีคนช่วยถ้างานมีปัญหา",
    detail: "หากงานไม่เรียบร้อยหลังเสร็จ ติดต่อ HOMEMA เพื่อให้ช่วยประสานต่อได้",
  },
];

const steps = [
  {
    title: "เลือกบริการ",
    detail: "เลือกใช้บริการงานช่างที่ต้องการได้",
  },
  {
    title: "เลือกช่างมืออาชีพ",
    detail: "เราคัดสรรช่างที่มีประสบการณ์มากกว่า 5 ปี พร้อมรีวิวจากลูกค้าจริง เพื่อให้คุณมั่นใจได้สูงสุด",
  },
  {
    title: "ปรึกษาและนัดหมาย",
    detail: "พูดคุยรายละเอียดงาน ค่าบริการ และนัดหมายกับช่างได้โดยตรง",
  },
  {
    title: "รับประกันจาก HOMEMA",
    detail: "ปลอดภัยและวางใจได้ว่างานเสร็จ หากพบปัญหา เราพร้อมช่วยเหลือคุณเสมอ",
  },
];

export default function Mainpages() {
  return (
    <>
      <Navbar />

      <header className="home-hero">
        <div className="home-hero-photo d-md-none" aria-hidden="true" />
        <div className="container home-hero-inner">
          <div className="home-hero-card">
            <h1 className="home-hero-title">
              บริการช่างมืออาชีพจาก HOMEMA
              <span>ผลงานดี สะดวก ไร้ปัญหาการทิ้งงาน</span>
            </h1>
            <ul className="home-hero-points">
              <li>
                <i className="fa-solid fa-check" />
                ช่างมืออาชีพ
              </li>
              <li>
                <i className="fa-solid fa-check" />
                ไม่มีประวัติอาชญากรรม
              </li>
              <li>
                <i className="fa-solid fa-check" />
                ยืนยันด้วยรีวิวจากลูกค้าจริง
              </li>
            </ul>
            <Link to="/request" className="btn btn-warning home-hero-cta">
              <i className="fa-solid fa-magnifying-glass me-2" />
              จ้างช่าง
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="home-section">
          <div className="container">
            <div className="home-section-head home-section-head-start">
              <div>
                <h2>เริ่มจากปัญหาที่บ้าน</h2>
                <p>เลือกหมวดให้ตรงกับงาน แล้วดูช่างที่รับงานนั้นได้ทันที</p>
              </div>
              <Link to="/list" className="btn btn-outline-dark">
                ดูช่างทั้งหมด
              </Link>
            </div>
            <div className="row g-3">
              {categories.map((category) => (
                <div className="col-6 col-md-4" key={category.name}>
                  <Link
                    to={`/list?category=${encodeURIComponent(category.name)}`}
                    className="home-category"
                  >
                    <img src={category.image} alt={category.name} />
                    <div>
                      <strong>{category.name}</strong>
                      <span>{category.hint}</span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="home-section home-section-muted">
          <div className="container">
            <div className="home-section-head home-section-head-start">
              <div>
                <h2>บริการที่เรียกใช้บ่อย</h2>
                <p>ราคาตามรายการของ HOMEMA กดเข้าไปดูรายละเอียดได้</p>
              </div>
              <Link to="/request" className="btn btn-outline-dark">
                ดูบริการทั้งหมด
              </Link>
            </div>
            <div className="row g-3">
              {popularServices.map((service) => (
                <div className="col-6 col-lg-3" key={service.name}>
                  <Link to="/request" className="home-offer">
                    <img src={service.image} alt="" />
                    <div className="home-offer-body">
                      <strong>{service.name}</strong>
                      <span>{service.price}</span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="home-section">
          <div className="container">
            <div className="home-section-head">
              <h2>ทำไมถึงใช้ HOMEMA</h2>
              <p>จุดที่ช่วยให้การจ้างช่างจบงานได้ครบ</p>
            </div>
            <div className="row g-3">
              {reasons.map((reason) => (
                <div className="col-md-6 col-xl-3" key={reason.title}>
                  <article className="home-reason">
                    <i className={reason.icon} />
                    <h3>{reason.title}</h3>
                    <p>{reason.detail}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="home-section home-section-muted">
          <div className="container">
            <div className="row g-4 align-items-stretch">
              <div className="col-lg-5">
                <div className="home-steps">
                  <h2>4 ขั้นตอนง่าย ๆ ใช้บริการช่างผ่าน HOMEMA</h2>
                  <ol>
                    {steps.map((step, index) => (
                      <li key={step.title}>
                        <span className="home-step-index">{index + 1}</span>
                        <div>
                          <h3>{step.title}</h3>
                          <p>{step.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <div className="col-lg-7">
                <div
                  className="home-steps-photo"
                  role="img"
                  aria-label="บ้านที่ต้องการบริการช่าง"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="home-section">
          <div className="container">
            <div className="home-about">
              <div>
                <h2>เกี่ยวกับเรา</h2>
                <p>
                  HOMEMA มีทีมช่างที่ชำนาญงานประปา ไฟฟ้า บ้านและสวน ซ่อมอุปกรณ์ งานสี งานไม้
                  และการบำรุงรักษาทรัพย์สินของลูกค้า
                </p>
              </div>
              <div className="home-about-actions">
                <Link className="btn btn-warning btn-lg" to="/request">
                  จ้างช่าง
                </Link>
                <Link className="btn btn-outline-dark btn-lg" to="/list">
                  ดูรายชื่อช่าง
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <div className="container home-footer-inner">
          <div>HOMEMA</div>
          <nav>
            <Link to="/list">รายชื่อผู้ให้บริการ</Link>
            <Link to="/request">บริการ</Link>
            <Link to="/forum">ติดต่อ</Link>
          </nav>
          <div>© 2026</div>
        </div>
      </footer>
    </>
  );
}
