import React, { useState } from 'react';
import { use } from 'react';
import './Bottles.css'
import Bottle from '../Bottle/Bottle';
import './Bottles.css'
const Bottles = ({ bottlesPromise }) => {

    const [cart, setCart] = useState([])

    const bottles = use(bottlesPromise)

    const handleAddToCart = (bottle) =>{
        console.log("bottle Will added", bottle)
    }

    //console.log(bottles)
    return (
        <div>
            <h3>Bottles : {bottles.length}</h3>
            <div className='bottles-container'>
                {
                    bottles.map(bottle => <Bottle key={bottle.id} handleAddToCart = {handleAddToCart} bottle={bottle}></Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;