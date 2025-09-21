import React, { useEffect, useState } from 'react';
import { use } from 'react';
import './Bottles.css'
import Bottle from '../Bottle/Bottle';
import './Bottles.css'
import { addToStoredCard, getStoreCard } from '../../utilities/localStorage';
const Bottles = ({ bottlesPromise }) => {

    const [cart, setCart] = useState([])

    const bottles = use(bottlesPromise)

    // Use Effect
    useEffect(() => {
        const storedCardIds = getStoreCard();
        //console.log(storedCardIds,bottles)
        const storedCard = []
        for(const id of storedCardIds){
            console.log(id);
            const cartBottle = bottles.find(bottle => bottle.id === id);
            if(cartBottle){
                storedCard.push(cartBottle)
            }
        }

       // console.log(storedCard)
       setCart(storedCard)



    }, [bottles])

    const handleAddToCart = (bottle) =>{
        //console.log("bottle Will added", bottle)
        const newCart = [...cart, bottle]
        setCart (newCart)

        // save the bottle id in the card
        addToStoredCard(bottle.id)
    }

    //console.log(bottles)
    return (
        <div>
            <h3>Bottles : {bottles.length}</h3>
            <p>Added To cart : {cart.length}</p>
            <div className='bottles-container'>
                {
                    bottles.map(bottle => <Bottle key={bottle.id} handleAddToCart = {handleAddToCart} bottle={bottle}></Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;