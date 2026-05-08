import { useState } from "react";
import ProductCard from './components/ProductCard';
import './App.css';
import c01 from './assets/c01.jpg';
import c02 from './assets/c02.jpg';
import c03 from './assets/c03.jpg';
import c05 from './assets/c05.jpg';
import c06 from './assets/c06.jpg';
import c07 from './assets/c07.jpg';
import c08 from './assets/c08.jpg';
import c09 from './assets/c09.jpg';
import c10 from './assets/c10.jpg';
import c11 from './assets/c11.jpg';
import c99 from './assets/c99.jpg';


function App() {
  const [name, setName] = useState("");
  const [category] = useState([
    {id:"01", text:"가공식품", img:c01},
    {id:"02", text:"신선식품", img:c02},
    {id:"03", text:"일상용품", img:c03},
    {id:"05", text:"의약품/의료기기", img:c05},
    {id:"06", text:"교육/문화용품", img:c06},
    {id:"07", text:"디지털/가전", img:c07},
    {id:"08", text:"가구/인테리어", img:c08},
    {id:"09", text:"의류", img:c09},
    {id:"10", text:"전문스포츠/레저", img:c10},
    {id:"11", text:"패션잡화", img:c11},
    {id:"99", text:"기타", img:c99}
  ])
  const [classificationImg, setClassificationImg] = useState("");
  const [inventory, setInventory] = useState("");
  
  const [productList, setProductList] = useState([
    { 
      id: 1, 
      name: "상품명1", 
      classificationImg: c01, 
      inventory: 150, 
      remain: 45,
      messege: ""
    },
    { 
      id: 2, 
      name: "상품명2", 
      classificationImg: c02, 
      inventory: 150, 
      remain: 45,
      messege: "전달사항1"
    },
    { 
      id: 3, 
      name: "상품명3", 
      classificationImg: c03, 
      inventory: 150, 
      remain: 45,
      messege: "전달사항2"
    }
  ]);


  const addProduct = () => {
    if (!name) {
      alert("상품명 필수입력");
      return; 
    }

    const newProduct = {
      id: Date.now(),
      name: name,
      classificationImg: classificationImg || "./assets/c02.jpg", 
      inventory: Number(inventory), 
      remain: 0,
      messege: ""
    };

    setProductList([...productList, newProduct]);
    
    setName(""); 
    setClassificationImg("");
    setInventory("");
  };

  const deleteProduct = (targetId) => {
    setProductList(productList.filter((Product) => Product.id !== targetId));
  };


  const updateRemainStock = (targetId, stock) => {
    setProductList(productList.map((product) => {
      if (product.id === targetId) {
        const newRemain = Math. min(product.inventory, product.remain + Number(stock));
        return { ...product, remain: newRemain };
      } 
      return product;
    }));
  };
  const updateRemainShipment = (targetId, stock) => {
    setProductList(productList.map((product) => {
      if (product.id === targetId) {
        const newRemain = Math. max(0, product.remain - Number(stock));
        return { ...product, remain: newRemain };
      } 
      return product;
    }));
  };

  const updateMessege = (targetId, newMessege) => {
    setProductList(productList.map((product) => {
      if (product.id === targetId) {
        return { ...product, messege: newMessege };
      } 
      return product;
    }));
  };



  return (
    <div className='app-wrap'>
      <h2>재고 관리</h2>
      
      <div className="input-box">
        <input 
          type="text" 
          placeholder="상품명" 
          value={name}
          onChange={(e) => setName(e.target.value)} 
        />
        <select name="classification" required value={classificationImg} onChange={(e) => setClassificationImg(e.target.value)}>
          <option value="" disabled hidden>코드분류 선택</option>
          {category.map((item) => (
            <option key={item.id} value={item.img}>{item.text}</option>
          ))}
        </select>
        <input
          type="number" 
          placeholder="최대재고량" 
          value={inventory}
          onChange={(e) => setInventory(e.target.value)} 
        />
        <button onClick={addProduct}>등록</button>
      </div>

      <div className="product-board">
        {productList.map((product) => (
          <ProductCard
            key={product.id}
            data={product}
            onDelete={deleteProduct}
            onUpdateRemainStock={updateRemainStock}
            onUpdateRemainShipment={updateRemainShipment}
            onUpdateMessege={updateMessege}
          />
        ))}
      </div>
    </div>
  );
}

export default App;