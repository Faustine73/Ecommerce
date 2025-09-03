import React, { useContext, useState } from 'react';
import { ShopContext } from '../../context/shopContext';
import './shop.css';


const Product = (props) => {
  const { id, productName, description, price, productImage  } = props.data;
  const { addToCart, cartItems } = useContext(ShopContext);
  const cartItemsAmount = cartItems[id];

  const [showModal, setShowModal] = useState(false);

  function clickHandler() {
    setShowModal(true);
  };

  function closeHandler() {   
    setShowModal(false);
  }
 

  return (    
    <div className="product grid md:grid-cols-4">
          <div className="md:col-span-4 border-2 r-2 hover:shadow-lg bg-white rounded overflow-hidden shadow-md relative">
							<img src={productImage} alt={productName} onClick={clickHandler} className="w-full   object-cover"/>
              <div className='flex block gap-5 '>
                <div className=" mt-20">
								<span className="font-bold">{productName}</span>
								<span className=" ml-5">Rfw{price}</span>
							  </div>
                <div>
                  <button className=" mt-20 border[#ff6363]cursor-pointer border-2  p-3 r-3 rounded-full hover:bg-black hover:text-white " onClick={() => addToCart(id)}> 
                    Add To Cart{cartItemsAmount > 0 && <>({cartItemsAmount})</>}
                  </button> 
                </div>
              </div>
					</div>
      

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeHandler}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <img src={productImage} alt={productName} className="modal-img" />
            <div className="modal-info">
              <h2>{productName}</h2>
              <p><b>Price: Rfw{price}</b></p>
              <p>{description}</p>
            </div> 
            <button className="close-btn" onClick={closeHandler}>✕</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;
