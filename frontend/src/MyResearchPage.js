import React, { useEffect, useState } from "react";

function MyResearchPage() {
  const [references, setReferences] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/reference")
      .then((res) => res.json())
      .then((data) => {
        console.log("✅ Reference data:", data);
        setReferences(data);
      })
      .catch((err) => {
        console.error("❌ Error fetching references:", err);
      });
  }, []);

  return (
    <div style={{ padding: "30px", maxWidth: "900px", margin: "0 auto" }}>
      <h1>🧠 หัวข้อวิจัย</h1>
      <h2>พัฒนาระบบตรวจจับและจำแนกโรคใบข้าวโพดด้วย Deep Learning</h2>
      <p>
        งานวิจัยนี้มีเป้าหมายเพื่อพัฒนาโมเดล Deep Learning ที่สามารถจำแนกโรคใบข้าวโพด ได้แก่
        โรคราสนิม, โรคใบไหม้ และโรคใบจุดเทา โดยใช้โมเดล CNN, MobileNetV2, ResNet50 และ EfficientNetB0
        ร่วมกับเทคนิค Transfer Learning และ Data Augmentation เพื่อเพิ่มความแม่นยำและประสิทธิภาพของโมเดล
      </p>
      <p>
        ระบบถูกพัฒนาให้สามารถใช้งานผ่าน Web Application โดยผู้ใช้สามารถอัปโหลดภาพจากมือถือหรือกล้อง IP Camera
        เพื่อทำการวิเคราะห์โรคได้แบบเรียลไทม์ ทั้งนี้พบว่า MobileNetV2 ให้ผลลัพธ์ดีที่สุด ด้วยความแม่นยำ 91.74%
        และเวลาในการฝึกสั้นที่สุด
      </p>
      <p>
        การพัฒนาเทคโนโลยีนี้สามารถช่วยเกษตรกรวินิจฉัยโรคพืชได้เร็วขึ้น ลดต้นทุนการผลิต และลดการใช้สารเคมีที่ไม่จำเป็น
      </p>

      <hr style={{ margin: "40px 0" }} />
      <h2>📚 รายการอ้างอิง (รูปแบบ IEEE)</h2>
      <ol>
        {references.map((ref, index) => (
          <li key={ref.id} style={{ marginBottom: "12px" }}>
            <strong>{ref.title}</strong>{" "}
            {ref.url && (
              <>
                <a href={ref.url} target="_blank" rel="noreferrer">[แหล่งที่มา]</a>{" "}
              </>
            )}
            {ref.pdf_link && (
              <>
                <a href={ref.pdf_link} target="_blank" rel="noreferrer">[PDF]</a>
              </>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default MyResearchPage;
