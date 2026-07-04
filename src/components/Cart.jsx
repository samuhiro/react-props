import Product from './Product.jsx'

function Cart(props) {
    return (
        <table className="table">
            <thead>
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">Name</th>
                    <th scope="col">Price</th>
                    <th scope="col">Quantity</th>
                    <th scope="col">Subtotal</th>
                </tr>
            </thead>
            <tbody>
                {props.products.map((product, i) => (
                    <Product
                        key={product.id}
                        product={product}
                        index={i}
                        onIncrease={props.onIncrease}
                        onDecrease={props.onDecrease}
                    />
                ))}
            </tbody>
        </table>
    )
}

export default Cart
