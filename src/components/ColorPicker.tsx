import React, { useState, useCallback } from "react";

export default function ColorPicker() {
  const [color, setColor] = useState("#000000");

  const handleChangeColor = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setColor(e.target.value);
    },
    []
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Mau nguoi dung chon:</h2>
      <input type="color" value={color} onChange={handleChangeColor} />

      <h2>Mau hien thi:</h2>
      <div style={{width: "200px", height: "100px", backgroundColor: color,}}></div>
    </div>
  );
}
