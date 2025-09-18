import React, { useRef, useState } from "react";
import './App.css';

function App() {
  const priceRef = useRef();
  const discountRef = useRef();
  const [finalPrice, setFinalPrice] = useState(null);

  const calculateDiscount = () => {
    const price = parseFloat(priceRef.current.value);
    const discount = parseFloat(discountRef.current.value);

    if (price && discount) {
      const discountAmount = (price * discount) / 100;
      const newPrice = price - discountAmount;
      setFinalPrice(newPrice);
    } else {
      setFinalPrice(null);
    }
  };

  const resetCalculator = () => {
    priceRef.current.value = "";
    discountRef.current.value = "";
    setFinalPrice(null);
  };

  return (
    <div className="container">
      <h2 className="title">Discount Calculator</h2>

      <div className="input-box">
        <input
          type="number"
          placeholder="Enter Original Price"
          ref={priceRef}
          className="input-field"
        />
      </div>

      <div className="input-box">
        <input
          type="number"
          placeholder="Enter Discount %"
          ref={discountRef}
          className="input-field"
        />
      </div>

      <div className="btn-group">
        <button onClick={calculateDiscount} className="btn calculate-btn">
          Calculate
        </button>
        <button onClick={resetCalculator} className="btn reset-btn">
          Reset
        </button>
      </div>

      {finalPrice !== null && (
        <h3 className="result">Final Price: RS {finalPrice}</h3>
      )}
    </div>
  );
}

export default App;
