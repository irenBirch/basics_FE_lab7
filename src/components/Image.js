import React, { useState } from "react";

function Image() {
  const [visible, setVisible] = useState(false);
  const [size, setSize] = useState(500);

  const handleAdd = () => setVisible(true);
  const handleIncrease = () => setSize((prev) => prev + 50);
  const handleDecrease = () => setSize((prev) => Math.max(100, prev - 50));
  const handleRemove = () => setVisible(false);

  return (
    <div style={{ textAlign: "center", marginTop: "10px" }}>
      {visible && (
        <img
          id="my-image"
          src="https://www.h-hotels.com/_Resources/Persistent/b/5/8/7/b5879b8d0c12e16d528497b01e1254569019ad73/stephansdom-wien-03.jpg"
          alt="Собор Святого Штефана у Відні"
          width={size}
        />
      )}
      <div>
        <button id="add-image" onClick={handleAdd}>Додати зображення</button>
        <button id="increase-size" onClick={handleIncrease}>Збільшити</button>
        <button id="decrease-size" onClick={handleDecrease}>Зменшити</button>
        <button id="remove-image" onClick={handleRemove}>Видалити</button>
      </div>
    </div>
  );
}

export default Image;
