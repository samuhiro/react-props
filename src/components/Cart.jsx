import Product from './Product.jsx'

function Cart(props) {

    const total =
        props.products.reduce((acc, product) =>
            acc + (product.price * product.quantity), 0);

    return (
        <table className="table">
            <thead>
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">{props.t.nameCol}</th>
                    <th scope="col">{props.t.priceCol}</th>
                    <th scope="col">{props.t.quantityCol}</th>
                    <th scope="col">{props.t.subtotalCol}</th>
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
            <tfoot>
                <tr>
                    <td colSpan="4" className="text-end fw-bold">{props.t.totalLabel}</td>
                    <td className="fw-bold">€ {total}</td>
                </tr>
            </tfoot>
        </table>
    )
}

export default Cart
