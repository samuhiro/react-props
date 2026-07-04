function Product(props) {
    return (
        <tr>
            <th scope="row">{props.index + 1}</th>
            <td>{props.product.name}</td>
            <td>€ {props.product.price}</td>
            <td>
                <div className="btn-group" role="group">
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => props.onDecrease(props.product.id)}
                    >-</button>
                    <button type="button" className="btn btn-primary" disabled>
                        {props.product.quantity}
                    </button>
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => props.onIncrease(props.product.id)}
                    >+</button>
                </div>
            </td>
            <td>€ {props.product.price * props.product.quantity}</td>
        </tr>
    )
}

export default Product
