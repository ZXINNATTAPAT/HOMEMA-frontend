import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const catalog = [
  {
    title: "บริการแนะนำ",
    items: [
      { image: require("../Photo/Smart Home.jpg"), name: "Smart Home อุปกรณ์พร้อมติดตั้ง", price: "฿5000" },
      { image: require("../Photo/s2.jpg"), name: "ฉีดพ่นน้ำยาฆ่าเชื้อ", price: "฿1990" },
    ],
  },
  {
    title: "บริการล้าง ทำความสะอาด",
    items: [
      { image: require("../Photo/s3.jpg"), name: "ล้างแอร์", price: "฿650" },
      { image: require("../Photo/s4.jpg"), name: "ล้างเครื่องซักผ้า", price: "฿890" },
    ],
  },
  {
    title: "กำจัดไรฝุ่น และฆ่าเชื้อ",
    items: [
      { image: require("../Photo/s5.jpg"), name: "กำจัดไรฝุ่นบนที่นอน-โซฟา", price: "฿1390" },
      { image: require("../Photo/s6.jpg"), name: "กำจัดคราบเปื้อน ซักที่นอน-โซฟา", price: "฿1890" },
    ],
  },
  {
    title: "อุปกรณ์คอมพิวเตอร์",
    items: [
      { image: require("../Photo/s7.jpg"), name: "ติดตั้งและแก้ไขปัญหาเครื่อง MAC", price: "฿1605" },
      { image: require("../Photo/s7.jpg"), name: "โอนย้ายข้อมูล (Backup) เครื่อง MAC", price: "฿2140" },
    ],
  },
  {
    title: "อุปกรณ์ Smart Home",
    items: [
      { image: require("../Photo/Smart Home.jpg"), name: "Smart Home อุปกรณ์พร้อมติดตั้ง", price: "฿15000" },
    ],
  },
];

const Requestlist = () => {
  return (
    <>
      <Navbar />
      <div className="container py-4">
        <div className="text-center mb-4">
          <img
            className="img-fluid rounded mb-4"
            src={require("../Photo/HOMEMA.png")}
            alt="HOMEMA"
            style={{ maxHeight: 240 }}
          />
          <div>
            <Link to="/mainproblem" className="btn btn-warning btn-lg">
              <i className="fa-solid fa-plus me-2" />
              แจ้งงานซ่อม
            </Link>
          </div>
        </div>

        {catalog.map((group) => (
          <section className="mb-5" key={group.title}>
            <h2 className="h4 mb-3">{group.title}</h2>
            <div className="row g-3">
              {group.items.map((item) => (
                <div className="col-12 col-md-6" key={`${group.title}-${item.name}-${item.price}`}>
                  <div className="card h-100 shadow-sm">
                    <img
                      src={item.image}
                      className="card-img-top"
                      alt={item.name}
                      style={{ height: 200, objectFit: "cover" }}
                    />
                    <div className="card-body d-flex flex-column">
                      <h3 className="h6 card-title">{item.name}</h3>
                      <p className="card-text fw-semibold mt-auto mb-3">{item.price}</p>
                      <Link to="/mainproblem" className="btn btn-outline-warning">
                        แจ้งงานนี้
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
};

export default Requestlist;
