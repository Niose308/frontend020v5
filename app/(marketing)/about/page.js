import Footer from "@/app/components/Footer";
import Image from "next/image";
import Link from 'next/link';
import Card from "@/app/components/Card";
export default function About() {
  return (
    <>
    <h1
  style={{
    fontFamily: "Prompt, sans-serif", // หรือฟอนต์ไทยอื่นๆ
    fontSize: "2.8rem",
    color: "#2e7d32",
    WebkitTextStroke: "0.8px white",
    textShadow: "0 0 4px rgba(255,255,255,0.5)",
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: "1.5rem",
  }}
>
  ข้อมูลทั่วไปเกี่ยวกับบริษัท Ford:
</h1>

<p
  style={{
        padding: "20px",
        maxWidth: "1300px",
        margin: "0 auto",
        fontSize: "18px",
        lineHeight: "1.8",
        textAlign: "justify"
      }}>
  บริษัทฟอร์ด (Ford Motor Company) เป็นหนึ่งในผู้ผลิตรถยนต์รายใหญ่ของโลก มีต้นกำเนิดจากประเทศสหรัฐอเมริกา และเป็นบริษัทที่มีบทบาทสำคัญในประวัติศาสตร์ของอุตสาหกรรมยานยนต์ โดยเฉพาะในด้านการผลิตแบบสายการผลิต (Assembly Line)
</p>

<p
  style={{
        padding: "20px",
        maxWidth: "1300px",
        margin: "0 auto",
        fontSize: "18px",
        lineHeight: "1.8",
        textAlign: "justify"
      }}>
  ค.ศ. 1928 ดอกเตอร์ จอร์จ เจ ฟิเชอร์ (Dr. George J. Fisher) ได้ปรับปรุงและเปลี่ยนแปลงกติกาการเล่นวอลเลย์บอล 
  เพื่อใช้ในการแข่งขันกีฬาวอลเลย์บอลในระดับชาติ และได้เผยแพร่กีฬาวอลเลย์บอลจนได้รับสมญานามว่า 
  บิดาแห่งกีฬาวอลเลย์บอล
</p>
<h1 style={{ 
  fontSize: "20px", 
  marginTop: "20px", 
  marginLeft: "0px",   // ✅ ขยับจากขอบซ้ายเล็กน้อย
  textAlign: "left",
  fontWeight: "bold"     // ✅ ชัดเจนว่าอยู่ซ้าย
}}><center>
ข้อมูลทั่วไปของบริษัท Ford
</center></h1>
<p style={{
        padding: "20px",
        maxWidth: "1300px",
        margin: "0 auto",
        fontSize: "18px",
        lineHeight: "1.8",
        textAlign: "justify"
      }}>
       ผู้บุกเบิกสายการผลิต (Assembly Line):

ฟอร์ดเป็นบริษัทแรก ๆ ที่นำระบบสายพานการผลิตมาใช้ในปี 1913 ซึ่งช่วยให้ผลิตรถยนต์ได้จำนวนมากขึ้น และราคาถูกลง

รถรุ่น Ford Model T กลายเป็นรถยนต์คันแรกที่ “ประชาชนทั่วไปสามารถเป็นเจ้าของได้”

การขยายธุรกิจทั่วโลก:

ฟอร์ดมีโรงงานและเครือข่ายการขายทั่วโลก รวมถึงในยุโรป เอเชีย ละตินอเมริกา และแอฟริกา

มีสาขาในประเทศไทยภายใต้ชื่อ ฟอร์ด ประเทศไทย โดยมีการผลิตและจำหน่ายรุ่นยอดนิยม เช่น Ford Ranger, Ford Everest

นวัตกรรมและการพัฒนา:

Ford มุ่งเน้นด้านเทคโนโลยี เช่น ระบบช่วยขับอัตโนมัติ, การเชื่อมต่อ (connectivity), และยานยนต์ไฟฟ้า (EV)

มีแผนพัฒนา รถยนต์ไฟฟ้า (Ford EV) อย่างต่อเนื่อง เช่น Mustang Mach-E และรถกระบะไฟฟ้า F-150 Lightning
        </p>

<h1 style={{ 
  fontSize: "20px", 
  marginTop: "20px", 
  marginLeft: "0px",   // ✅ ขยับจากขอบซ้ายเล็กน้อย
  textAlign: "left",
  fontWeight: "bold"     // ✅ ชัดเจนว่าอยู่ซ้าย
}}><center>
รถยนต์ยอดนิยมของ Ford
</center></h1>
<p style={{
        padding: "20px",
        maxWidth: "1300px",
        margin: "0 auto",
        fontSize: "18px",
        lineHeight: "1.8",
        textAlign: "justify"
      }}>
       Ford Ranger – รถกระบะยอดนิยม โดยเฉพาะในเอเชียและออสเตรเลีย

Ford Everest – รถ SUV ขนาดกลาง

Ford F-Series – รถกระบะฟูลไซส์ ขายดีอันดับ 1 ในสหรัฐ

Ford Mustang – รถสปอร์ตที่เป็นสัญลักษณ์ของแบรนด์

Ford Explorer / Escape – รถ SUV ขายดีในอเมริกาเหนือ
        </p>        

<h1 style={{ 
  fontSize: "20px", 
  marginTop: "20px", 
  marginLeft: "0px",   // ✅ ขยับจากขอบซ้ายเล็กน้อย
  textAlign: "left",
  fontWeight: "bold"     // ✅ ชัดเจนว่าอยู่ซ้าย
}}><center>
วิสัยทัศน์ของฟอร์ด
</center></h1>
<p style={{
        padding: "20px",
        maxWidth: "1300px",
        margin: "0 auto",
        fontSize: "18px",
        lineHeight: "1.8",
        textAlign: "justify"
      }}>
       “To help build a better world, where every person is free to move and pursue their dreams.”
(เพื่อสร้างโลกที่ดีกว่า ที่ทุกคนสามารถเคลื่อนไหวได้อย่างอิสระและทำตามความฝันของตน)
        </p>                
  <Card />
  <Footer />
    </>
    
  );
}
