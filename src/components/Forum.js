import React from "react";
import Navbar from "./Navbar";

function Forum() {
  return (
    <>
      <Navbar />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h1 className="h3 mb-3">ติดต่อ HOMEMA</h1>
                <p className="text-secondary">
                  หากต้องการสอบถามบริการหรือแจ้งปัญหาการใช้งาน ติดต่อเราได้ตามช่องทางด้านล่าง
                </p>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item px-0">
                    โทรศัพท์: <a href="tel:00612312593">006-123-12593</a>
                  </li>
                  <li className="list-group-item px-0">
                    อีเมล: <a href="mailto:Homema@gmail.com">Homema@gmail.com</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Forum;
