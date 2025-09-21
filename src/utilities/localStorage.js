const getCartFromLocalStorage = () => {
    const storedCartString = localStorage.getItem('cart');
    if(storedCartString){
        const storedCart = JSON.parse(storedCartString)
        return storedCart;
    }
    return [];
}

const saveCartToLocalStorage = cart =>{
    const cartStringiFied = JSON.stringify(cart);
    localStorage.setItem('cart',cartStringiFied)
}

const addItemToCartLocalStorage = id => {
    const cart = getCartFromLocalStorage();
    const newCart = [...cart, id]

    saveCartToLocalStorage(newCart)
}

export{getCartFromLocalStorage as getStoreCard, addItemToCartLocalStorage as addToStoredCard}