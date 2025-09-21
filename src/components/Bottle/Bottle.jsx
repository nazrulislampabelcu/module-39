import React from 'react';
import './Bottle.css'
const Bottle = ({ bottle, handleAddToCart}) => {
    const { img, name, price, stack } = bottle;
    return (
        <div className='card bottle'>
            <img src={img} alt="" />
            <h3>{name}</h3>
            <b> $ {price}</b>
            <h4>{stack} Remaining</h4>
            <button onClick={()=> handleAddToCart(bottle)}>Buy Now</button>
        </div>

    );
};

export default Bottle;