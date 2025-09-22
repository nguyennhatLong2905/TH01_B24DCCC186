import React, { useState } from "react";

function Bai3() {
  const products = [
    { id: 1, name: "Sách", price: 10000 },
    { id: 2, name: "Bút", price: 5000 },
    { id: 3, name: "Vở", price: 7000 },
  ];

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  // Component con trong cùng file
  const ProductItem = ({ product }) => (
    <div style={{ marginBottom: "10px" }}>
      {product.name} - {product.price.toLocaleString()}₫
      <button style={{ marginLeft: "10px" }} onClick={() => addToCart(product)}>
        Thêm vào giỏ
      </button>
    </div>
  );

  const Cart = () => {
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);
    return (
      <div style={{ marginTop: "20px" }}>
        <h2>Giỏ hàng</h2>
        {cartItems.length === 0 ? (
          <p>Chưa có sản phẩm nào</p>
        ) : (
          <ul>
            {cartItems.map((item, index) => (
              <li key={index}>
                {item.name} - {item.price.toLocaleString()}₫
              </li>
            ))}
          </ul>
        )}
        <h3>Tổng tiền: {total.toLocaleString()}₫</h3>
      </div>
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Danh sách sản phẩm</h1>
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
      <Cart />
    </div>
  );
}

export default Bai3;
