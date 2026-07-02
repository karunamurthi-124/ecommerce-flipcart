import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
}

export default function ProductDetail({ cartItems, setCartItems }) {
    const [product, setProduct] = useState(null);
    const { id } = useParams();
    const [qty, setQty] = useState(1);

    useEffect(() => {
        const apiBase = import.meta.env.VITE_API_URL || "http://localhost:8000";

        fetch(`${apiBase}/api/v1/product/${id}`)
            .then((res) => res.json())
            .then((res) => setProduct(res.product))
            .catch(console.error);
    }, [id]);

    const existingCartItem = useMemo(() => {
        if (!product) return undefined;
        return cartItems.find((item) => item.product._id === product._id);
    }, [cartItems, product]);

    const maxAddQty = useMemo(() => {
        if (!product) return 0;
        const inCartQty = existingCartItem?.qty || 0;
        return clamp(product.stock - inCartQty, 0, product.stock);
    }, [existingCartItem?.qty, product]);

    useEffect(() => {
        // If user already has some qty in cart, ensure local qty picker is valid.
        if (!product) return;
        if (maxAddQty <= 0) setQty(1);
        else setQty((prev) => clamp(prev, 1, maxAddQty || 1));
    }, [maxAddQty, product]);

    if (!product) return null;

    function addtoCart() {
        if (product.stock === 0) {
            toast.error("This product is out of stock.");
            return;
        }

        const itemExist = existingCartItem;
        const requestedQty = clamp(qty, 1, product.stock);

        if (!itemExist) {
            const toAdd = clamp(requestedQty, 1, product.stock);
            setCartItems((state) => [...state, { product, qty: toAdd }]);
            toast.success("Cart Item Added successfully!");
            return;
        }

        const updatedQty = clamp(itemExist.qty + requestedQty, 1, product.stock);
        if (updatedQty === itemExist.qty) {
            toast.info("Cannot add more than available stock.");
            return;
        }

        setCartItems((state) =>
            state.map((i) =>
                i.product._id === product._id ? { ...i, qty: updatedQty } : i
            )
        );

        toast.success("Cart updated successfully!");
    }

    function increaseQty() {
        if (product.stock === qty) return;
        setQty((state) => state + 1);
    }

    function decreaseQty() {
        if (qty <= 1) return;
        setQty((state) => state - 1);
    }

    const plusDisabled = product.stock === 0 || qty >= maxAddQty;

    return (
        <div className="container container-fluid">
            <div className="row f-flex justify-content-around">
                <div className="col-12 col-lg-5 img-fluid" id="product_image">
                    <img
                        src={product.images?.[0]?.image || "/images/products/1.jpg"}
                        alt={product.name || "product"}
                        height="500"
                        width="500"
                    />
                </div>

                <div className="col-12 col-lg-5 mt-5">
                    <h3>{product.name}</h3>
                    <p id="product_id">Product # {product._id}</p>

                    <hr />

                    <div className="rating-outer">
                        <div
                            className="rating-inner"
                            style={{
                                width: `${((Number(product.ratings) || 0) / 5) * 100}%`,
                            }}
                        ></div>
                    </div>

                    <hr />

                    <p id="product_price">{product.price}</p>

                    <div className="stockCounter d-inline">
                        <button
                            type="button"
                            className="btn btn-danger minus"
                            onClick={decreaseQty}
                            disabled={qty <= 1}
                        >
                            -
                        </button>

                        <input
                            type="number"
                            className="form-control count d-inline"
                            value={qty}
                            readOnly
                        />

                        <button
                            type="button"
                            className="btn btn-primary plus"
                            onClick={() => {
                                if (plusDisabled) {
                                    toast.info("Reached available stock limit.");
                                    return;
                                }
                                increaseQty();
                            }}
                            disabled={plusDisabled}
                        >
                            +
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={addtoCart}
                        disabled={product.stock === 0 || maxAddQty <= 0}
                        id="cart_btn"
                        className="btn btn-primary d-inline ml-4"
                    >
                        Add to Cart
                    </button>

                    <hr />

                    <p>
                        Status:{" "}
                        <span
                            id="stock_status"
                            className={product.stock > 0 ? "text-success" : "text-danger"}
                        >
                            {product.stock > 0 ? "In Stock" : "Out of Stock"}
                        </span>
                    </p>

                    <hr />

                    <h4 className="mt-2">Description:</h4>
                    <p>{product.description}</p>
                    <hr />

                    <p id="product_seller mb-3">
                        Sold by: <strong>{product.seller}</strong>
                    </p>

                    <div className="rating w-50"></div>
                </div>
            </div>
        </div>
    );
}



