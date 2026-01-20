export default function Card() {
  return (
    <div className="card-group" style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
      <div className="card" style={styles.card}>
        <img src="/images/sport-double-cab-1024x576.jpg" className="card-img-top" alt="" style={styles.img} width={300} height={300} />
        <div className="card-body">
          <h5 className="card-title">Ford Ranger Sport Double Cab 2.0L Turbo HR 6AT</h5>
          <p className="card-text">การผสมผสานระหว่างการใช้งานเชิงพาณิชย์และความสะดวกสบายสำหรับผู้โดยสาร โดยเฉพาะในชีวิตประจำวันหรือการเดินทางไกล</p>
          <p className="card-text"><small className="text-body-secondary">Ford ranger</small></p>
        </div>
      </div>

      <div className="card" style={styles.card}>
         <img src="/images/xls-open-cab-1-1024x576.jpg" className="card-img-top" alt="" style={styles.img} width={300} height={300} />
        <div className="card-body">
          <h5 className="card-title">Ford Ranger XLS Open Cab 2.0L Turbo HR 6AT</h5>
          <p className="card-text">เน้นการใช้งานบรรทุกของและการขับขี่ที่สะดวก สำหรับผู้ที่ต้องการพื้นที่ท้ายกระบะมากขึ้นหรือไม่จำเป็นต้องรับผู้โดยสารเยอะ</p>
          <p className="card-text"><small className="text-body-secondary">Ford ranger</small></p>
        </div>
      </div>

      <div className="card" style={styles.card}>
        <img src="/images/titanium-1024x576.jpg" className="card-img-top" alt="" style={styles.img} width={300} height={300} />
        <div className="card-body">
          <h5 className="card-title">Ford Everest Titanium+ PPV 2.0L Bi-Turbo 4x4 10AT</h5>
          <p className="card-text">ด้วยคุณสมบัติที่เหมาะสมทั้งการขับขี่ในเมืองและการลุยทาง off-road ซึ่งจุดเด่นของรถ SUV คือความ สะดวกสบาย, สมรรถนะที่ดี, และ ความปลอดภัยสูง ทั้งในทางหลวงและเส้นทางที่ทุรกันดาร

</p>
          <p className="card-text"><small className="text-body-secondary">Ford SUV</small></p>
        </div>
      </div>
    </div>
    
    
  );
}

const styles = {
  card: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    width: '300px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  img: {
    width: '100%',
    borderRadius: '6px',
  },
};

