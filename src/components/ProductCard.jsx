import { useState } from "react";
import './ProductCard.css';

function ProductCard({ data, onDelete, onUpdateRemainStock, onUpdateRemainShipment, onUpdateMessege }) {
    const [isEditing, setIsEditing] = useState(false);
    const [tempMessege, setTempMessege] = useState(data.messege);

    const [stockInput, setStockInput] = useState("");

    const inventoryPercent = Math.floor((data.remain / data.inventory) * 100);

    const handleSaveMessege = () => {
        onUpdateMessege(data.id, tempMessege)
        setIsEditing(false)
    }

    const handleStock = () => {
        if (!stockInput) return;
        onUpdateRemainStock(data.id, stockInput);
        setStockInput("");
    }
    const handleShipment = () => {
        if (!stockInput) return;
        onUpdateRemainShipment(data.id, stockInput);
        setStockInput("");
    }

    return (
        <div className="product-card">
            <img src={data.classificationImg} alt="상품 사진" className="product-cover" />
            
            <div className="product-info">
                <div className="name-area">
                    <h3>{data.name}</h3>
                    <button className="delete-btn" onClick={() => onDelete(data.id)}>삭제</button>
                </div>

                <div className="inventory-area">
                    <div className="inventory-text">
                        <span>재고비율: {inventoryPercent}%</span>
                        <span>{data.remain} / {data.inventory} EA</span>
                    </div>
                    <div className="inventory-bg">
                        <div className="inventory-fill" style={{ width: `${inventoryPercent}%` }}></div>
                    </div>
                    
                    {data.remain <= 0 && (
                        <div className="add-stock-box">
                            <input 
                                type="number" 
                                placeholder="입고 수량" 
                                value={stockInput} 
                                onChange={(e) => setStockInput(e.target.value)} 
                            />
                            <button onClick={handleStock}>입고</button>
                        </div>
                    )}
                    {data.remain > 0 && data.remain < data.inventory && (
                        <div className="add-stock-box">
                            <input 
                                type="number" 
                                placeholder="수량" 
                                value={stockInput} 
                                onChange={(e) => setStockInput(e.target.value)} 
                            />
                            <button onClick={handleStock}>입고</button>
                            <button onClick={handleShipment}>출고</button>
                        </div>
                    )}
                    {data.remain >= data.inventory && (
                        <div className="add-stock-box">
                            <input 
                                type="number" 
                                placeholder="출고 수량" 
                                value={stockInput} 
                                onChange={(e) => setStockInput(e.target.value)} 
                            />
                            <button onClick={handleShipment}>출고</button>
                        </div>
                    )}
                </div>

                <div className="messege-area">
                    {isEditing ? (
                        <div className="edit-box">
                            <textarea 
                                value={tempMessege} 
                                onChange={(e) => setTempMessege(e.target.value)} 
                                placeholder="전달사항 입력"
                            />
                            <button className="save-btn" onClick={handleSaveMessege}>저장</button>
                        </div>
                    ) : (
                        <div className="messege-box">
                            <p className="messege-text">
                                {data.messege || "전달사항이 없습니다."}
                            </p>
                            <button className="edit-btn" onClick={() => setIsEditing(true)}>작성/수정</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProductCard;