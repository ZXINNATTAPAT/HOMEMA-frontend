import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";

const categories = [
  { name: "ระบบน้ำ", image: require("../Photo/s2.jpg") },
  { name: "ระบบไฟ", image: require("../Photo/s3.jpg") },
  { name: "เครื่องใช้ไฟฟ้า", image: require("../Photo/s4.jpg") },
  { name: "โครงสร้าง", image: require("../Photo/s5.jpg") },
  { name: "บริการและซ่อมบำรุง", image: require("../Photo/s6.jpg") },
  { name: "เบ็ดเตล็ด", image: require("../Photo/s7.jpg") },
];

const districts = [
  "คลองสาน", "คลองสามวา", "คลองเตย", "คันนายาว", "จตุจักร", "จอมทอง", "ดอนเมือง",
  "ดินแดง", "ดุสิต", "ตลิ่งชัน", "ทวีวัฒนา", "ทุ่งครุ", "ธนบุรี", "บางกอกน้อย",
  "บางกอกใหญ่", "บางกะปิ", "บางขุนเทียน", "บางคอแหลม", "บางซื่อ", "บางนา",
  "บางบอน", "บางรัก", "บางพลัด", "บางเขน", "บางแค", "บึงกุ่ม", "ปทุมวัน",
  "ประเวศ", "ป้อมปราบศัตรูพ่าย", "พญาไท", "พระนคร", "พระโขนง", "ภาษีเจริญ",
  "มีนบุรี", "ยานนาวา", "ราชเทวี", "ราษฎร์บูรณะ", "ลาดกระบัง", "ลาดพร้าว",
  "วังทองหลาง", "วัฒนา", "สวนหลวง", "สะพานสูง", "สัมพันธวงศ์", "สาทร",
  "สายไหม", "หนองจอก", "หนองแขม", "หลักสี่", "ห้วยขวาง",
];

const providers = [
  {
    name: "จารย์แดงเจ้าเก่า",
    category: "โครงสร้าง",
    district: "คลองสาน",
    phone: "085-020-8678",
    detail: "งานช่างทั่วไป งานตกแต่ง งานพื้น รีโนเวทออฟฟิศ และงานระบบ",
  },
  {
    name: "ช่างนกแอร์เย็น",
    category: "เครื่องใช้ไฟฟ้า",
    district: "บางนา",
    phone: "089-111-2233",
    detail: "ล้างแอร์ ซ่อมเครื่องใช้ไฟฟ้า และติดตั้งอุปกรณ์ในบ้าน",
  },
];

const Search = () => {
  const [searchParams] = useSearchParams();
  const requestedCategory = searchParams.get("category") || "";
  const initialCategory = categories.some((category) => category.name === requestedCategory)
    ? requestedCategory
    : "";
  const [selectedProvince, setSelectedProvince] = useState("กรุงเทพมหานคร");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const filtered = useMemo(() => {
    return providers.filter((provider) => {
      const categoryOk = !selectedCategory || provider.category === selectedCategory;
      const districtOk = !selectedDistrict || provider.district === selectedDistrict;
      return categoryOk && districtOk;
    });
  }, [selectedCategory, selectedDistrict]);

  const handleResetClick = () => {
    setSelectedProvince("กรุงเทพมหานคร");
    setSelectedDistrict("");
    setSelectedCategory("");
  };

  return (
    <>
      <Navbar />
      <div className="container py-4">
        <h1 className="h3 mb-4">หมวดหมู่งานซ่อม</h1>
        <div className="row g-3 mb-4">
          {categories.map((category) => (
            <div className="col-6 col-md-4 col-lg-2" key={category.name}>
              <button
                type="button"
                className={`card h-100 w-100 ${selectedCategory === category.name ? "border-warning border-3" : ""}`}
                onClick={() => setSelectedCategory(category.name)}
              >
                <img src={category.image} className="card-img-top" alt={category.name} style={{ height: 110, objectFit: "cover" }} />
                <div className="card-body py-2">
                  <p className="card-text mb-0">{category.name}</p>
                </div>
              </button>
            </div>
          ))}
        </div>

        <h2 className="h4">รายชื่อช่าง</h2>
        <div className="row g-3 align-items-end mb-3">
          <div className="col-md-4">
            <label className="form-label" htmlFor="province">จังหวัด</label>
            <select
              id="province"
              className="form-select"
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
            >
              <option value="กรุงเทพมหานคร">กรุงเทพมหานคร</option>
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label" htmlFor="district">เขต</label>
            <select
              id="district"
              className="form-select"
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
            >
              <option value="">ทุกเขต</option>
              {districts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-4">
            <button type="button" className="btn btn-outline-secondary" onClick={handleResetClick}>
              รีเซ็ตตัวกรอง
            </button>
          </div>
        </div>

        <div className="mb-3">
          {selectedCategory ? <span className="badge text-bg-warning me-2">{selectedCategory}</span> : <span className="badge text-bg-secondary me-2">ทุกหมวด</span>}
          <span className="badge text-bg-light text-dark border">{selectedProvince}</span>
          {selectedDistrict ? <span className="badge text-bg-light text-dark border ms-2">{selectedDistrict}</span> : null}
        </div>

        {filtered.length === 0 ? (
          <div className="alert alert-secondary">ไม่พบช่างตามตัวกรองที่เลือก</div>
        ) : (
          filtered.map((provider) => (
            <div className="card mb-3" key={provider.name}>
              <div className="card-body">
                <div className="row g-3 align-items-center">
                  <div className="col-md-2 text-center">
                    <img
                      src="https://bootdey.com/img/Content/avatar/avatar7.png"
                      alt={provider.name}
                      className="rounded-circle"
                      width="84"
                      height="84"
                    />
                  </div>
                  <div className="col-md-7">
                    <h3 className="h5">{provider.name}</h3>
                    <p className="mb-1">
                      <i className="fa-solid fa-location-dot me-2" />
                      {provider.district}, {selectedProvince}
                    </p>
                    <p className="text-secondary mb-0">{provider.detail}</p>
                  </div>
                  <div className="col-md-3">
                    <p className="mb-1">
                      <i className="fa-solid fa-phone me-2" />
                      {provider.phone}
                    </p>
                    <span className="badge text-bg-warning">{provider.category}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default Search;
