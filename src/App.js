import React, { useState } from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import Image from "./components/Image";
import GoodsCard from "./components/GoodsCard";
import "./style.css";

function App() {
  const [page, setPage] = useState("info"); 

  const goods = [
    { name: "Ноутбук Lenovo", price: 27000, image: "https://content.rozetka.com.ua/goods/images/original/364558684.jpg" },
    { name: "Смартфон Samsung", price: 23000, image: "https://tse2.mm.bing.net/th/id/OIP.AKV5hPw_dtSSMhMCU98uoAHaHa?w=1000&h=1000&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { name: "Навушники Marshall", price: 9000, image: "https://microless.com/cdn/products/9ee4e1d8d1b96718371f302547fbe84a-hi.jpg" },
    { name: "Мишка Logitech", price: 1500, image: "https://s13emagst.akamaized.net/products/25279/25278417/images/res_55eb80559ce891cb6644cc94aad3e9d4.jpg" },
    { name: "Клавіатура Redragon", price: 2200, image: "https://cyberdream.com.ua/content/images/3/1800x1800l80nn0/klavyatura-redragon-soraka-k647-k647wg-rgb-85380237397482.jpg" },
    { name: "Монітор LG", price: 6800, image: "https://hotline.ua/img/tx/215/2152701355.jpg" },
  ];

  if (page === "info") {
    return (
      <div className="App">
        <Header />
        <Content />
        <Image />
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <button onClick={() => setPage("shop")}>Перейти до завдання 2 (Галерея товарів)</button>
        </div>
      </div>
    );
  }

  if (page === "shop") {
    return (
      <div className="App">
        <h2 style={{ textAlign: "center", marginTop: "20px" }}>Галерея товарів</h2>
        <div className="gallery">
          {goods.map((item, index) => (
            <GoodsCard key={index} name={item.name} price={item.price} image={item.image} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <button onClick={() => setPage("info")}>Повернутись до завдання 1 (Хобі та фото)</button>
        </div>
      </div>
    );
  }
}

export default App;
