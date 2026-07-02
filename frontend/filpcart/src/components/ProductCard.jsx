import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ products = [] }) {
    return (
        <>
            {Array.isArray(products) &&
                products.map((p) => (
                    <div key={p._id || p.id} className="col-sm-12 col-md-6 col-lg-3 my-3">
                        <div className="card p-3 rounded">
                            <img
                                className="card-img-top mx-auto"
                                src={p.images[0].image || "/images/products/1.jpg"}
                                alt={p.name || "product"}
                            />
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">
                                    <Link to={"/product/" + p._id}>{p.name || "Product"}</Link>
                                </h5>
                                <div className="ratings mt-auto">
                                    <div className="rating-outer">
                                        <div className="rating-inner" style={{ width: `${p.ratings / 5 * 100}%` }}></div>
                                    </div>
                                </div>
                                <p className="card-text">${p.price ?? ""}</p>
                                <Link to={"/product/" + p._id} id="view_btn" className="btn btn-block">
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
        </>
    );
}

