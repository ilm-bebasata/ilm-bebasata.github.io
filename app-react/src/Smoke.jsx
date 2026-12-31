import React, { useState } from "react";
export default function Smoke() {
  const [n, setN] = useState(0);
  return (
    <div style={{position:"fixed",inset:"auto 12px 12px auto",zIndex:9999,background:"#123024",color:"#F2ECDC",
      border:"1px solid rgba(243,238,223,.2)",borderRadius:16,padding:"10px 14px",font:"13px/1.4 'Noto Kufi Arabic',sans-serif",
      direction:"rtl",boxShadow:"0 10px 30px rgba(0,0,0,.5)"}}>
      React شغّال جوّه الأب · <b onClick={() => setN(n + 1)} style={{cursor:"pointer",color:"#F0873F"}}>{n}</b>
    </div>
  );
}
