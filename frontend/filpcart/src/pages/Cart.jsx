import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

function canIncrease(item) {
    return Number(item.qty) < Number(item.product.stock);
}

function canDecrease(item) {
    return Number(item.qty) > 1;
}

export default function Cart({ cartItems, setCartItems }) {
    function increaseQty(item) {
        if (!canIncrease(item)) {
            toast.info('Cannot add more than available stock.');
            return;
        }

        setCartItems((prev) =>
            prev.map((i) =>
                i.product._id === item.product._id ? { ...i, qty: i.qty + 1 } : i
            )
        );
    }

    function decreaseQty(item) {
        if (!canDecrease(item)) {
            toast.info('Quantity cannot be less than 1.');
            return;
        }

        setCartItems((prev) =>
            prev.map((i) =>
                i.product._id === item.product._id ? { ...i, qty: i.qty - 1 } : i
            )
        );
    }

    function removeItem(item) {
        setCartItems((prev) => prev.filter((i) => i.product._id !== item.product._id));
    }

    const totalUnits = cartItems.reduce((acc, item) => acc + Number(item.qty || 0), 0);

    return cartItems.length > 0 ? (
        <Fragment>
            <div className="container container-fluid">
                <h2 className="mt-5">
                    Your Cart: <b>{totalUnits} items</b>
                </h2>

                <div className="row d-flex justify-content-between">
                    <div className="col-12 col-lg-8">
                        {cartItems.map((item) => {
                            const disablePlus = !canIncrease(item);
                            const disableMinus = !canDecrease(item);

                            return (
                                <Fragment key={item.product._id}>
                                    <hr />
                                    <div className="cart-item">
                                        <div className="row">
                                            <div className="col-4 col-lg-3">
                                                <img
                                                    src={item.product.images?.[0]?.image}
                                                    alt={item.product.name}
                                                    height="90"
                                                    width="115"
                                                />
                                            </div>

                                            <div className="col-5 col-lg-3">
                                                <Link to={"/product/" + item.product._id}>
                                                    {item.product.name}
                                                </Link>
                                            </div>

                                            <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                                                <p id="card_item_price">${item.product.price}</p>
                                            </div>

                                            <div className="col-4 col-lg-3 mt-4 mt-lg-0">
                                                <div className="stockCounter d-inline">
                                                    <button
                                                        type="button"
                                                        className="btn btn-danger minus"
                                                        onClick={() => decreaseQty(item)}
                                                        disabled={disableMinus}
                                                    >
                                                        -
                                                    </button>

                                                    <input
                                                        type="number"
                                                        className="form-control count d-inline"
                                                        value={item.qty}
                                                        readOnly
                                                    />

                                                    <button
                                                        type="button"
                                                        className="btn btn-primary plus"
                                                        onClick={() => increaseQty(item)}
                                                        disabled={disablePlus}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="col-4 col-lg-1 mt-4 mt-lg-0">
                                                <i
                                                    id="delete_cart_item"
                                                    onClick={() => removeItem(item)}
                                                    className="fa fa-trash btn btn-danger"
                                                ></i>
                                            </div>
                                        </div>
                                    </div>
                                </Fragment>
                            );
                        })}
                    </div>

                    <div className="col-12 col-lg-3 my-4">
                        <div id="order_summary">
                            <h4>Order Summary</h4>
                            <hr />

                            <p>
                                Subtotal:{' '}
                                <span className="order-summary-values">{totalUnits}(Units)</span>
                            </p>

                            <p>
                                Est. total:{' '}
                                <span className="order-summary-values">
                                    ${cartItems.reduce((acc, item) => acc + item.product.price * item.qty, 0)}
                                </span>
                            </p>

                            <hr />
                            <button
                                id="checkout_btn"
                                className="btn btn-primary btn-block"
                                onClick={async () => {
                                    const apiBase = import.meta.env.VITE_API_URL || "http://localhost:8000";
                                    try {
                                        const res = await fetch(`${apiBase}/api/v1/order`, {
                                            method: "POST",
                                            headers: { "Content-Type": "application/json" },
                                            // Send full product info as stored in cartItems (name, price, image)
                                            body: JSON.stringify(cartItems),
                                        });

                                        const data = await res.json();
                                        if (!data.success) {
                                            toast.error(data.message || "Order failed");
                                            return;
                                        }

                                        setCartItems([]);
                                        toast.success("Order placed successfully!");
                                    } catch (e) {
                                        toast.error("Order failed. Please try again.");
                                    }
                                }}
                            >
                                Place Order
                            </button>

                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    ) : (
        <h2 className="mt-5"> Your cart is Empty!</h2>
    );
}

