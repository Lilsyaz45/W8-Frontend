import React from "react";

import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";

const ORDERS = [
  {
    product: "Banana",
    price: 54.6,
    quantity: 3,
  },
  {
    product: "Computer",
    price: 100.5,
    quantity: 4,
  },
  {
    product: "Table",
    price: 1070,
    quantity: 3,
  },
];

export default function App() {
  const [orders, setOrders] = React.useState(ORDERS);

  const calculateTotal = () => {
    let total = 0;
    for (let order of orders) {
      total += order.price * order.quantity;
    }
    return total.toFixed(1);
  };

  const handleQuantityChange = (index, newQuantity) => {
  const updatedOrders = orders.map((order, i) => {
    if (i === index) {
      return { ...order, quantity: newQuantity };
    }
    return order;
  });
  
  setOrders(updatedOrders);
};

    


  return (
    <>
      <header>
        <h1>Your orders</h1>
      </header>

      <div className="order-list">
        {orders.map((order, index) => (
        <OrderCard
          key = {index}
          product = {order.product}
          price = {order.price}
          quantity = {order.quantity}
          onQuantityChange = {(newQuantity) => handleQuantityChange(index, newQuantity)}
        ></OrderCard>
        ))} 
      </div>

      <CheckoutButton total={calculateTotal()}></CheckoutButton>
    </>
  );
}
