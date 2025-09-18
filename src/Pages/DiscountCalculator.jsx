import React, { useRef, useState } from "react";

function DiscountCalculator() {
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

    return (
        <div style={{
            textAlign: "center",
            marginTop: "50px",
            fontFamily: "Arial, sans-serif"
        }}>
            <h2 style={{ color: "#333" }}>Discount Calculator</h2>

            <div style={{ margin: "10px" }}>
                <input
                    type="number"
                    placeholder="Enter Original Price"
                    ref={priceRef}
                    style={{
                        padding: "10px",
                        width: "250px",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                        outline: "none"
                    }}
                />
            </div>

            <div style={{ margin: "10px" }}>
                <input
                    type="number"
                    placeholder="Enter Discount %"
                    ref={discountRef}
                    style={{
                        padding: "10px",
                        width: "250px",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                        outline: "none"
                    }}
                />
            </div>

            <button
                onClick={calculateDiscount}
                style={{
                    padding: "10px 20px",
                    marginTop: "10px",
                    backgroundColor: "blue",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "16px"
                }}
            >
                Calculate
            </button>


            <h3 style={{ marginTop: "20px", color: "#007BFF" }}>
                Final Price: {finalPrice}
            </h3>

        </div>
    );
}

export default DiscountCalculator;
