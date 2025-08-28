import React from 'react'

function Product(props) {
    const { productName, price } = props;
    return (
        <div>
            <div>Product Informations</div>
            <hr />
            <div>
                <div>Name: {productName}</div>
                <div>Price: {price} TL </div>
            </div>
        </div>
    )
}

export default Product
