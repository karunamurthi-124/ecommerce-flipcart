import { Fragment } from "react";
import ProductCard from "../components/ProductCard";
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

function Home() {
    const [products, setProducts] = useState([]);
    const location = useLocation();

    const keyword = useMemo(() => {
        const params = new URLSearchParams(location.search);
        return params.get("keyword") || "";
    }, [location.search]);

    useEffect(() => {
        const apiBase = import.meta.env.REACT_APP_API_URL || "http://localhost:8000";

        const url = keyword
            ? `${apiBase}/api/v1/products?keyword=${encodeURIComponent(keyword)}`
            : `${apiBase}/api/v1/products`;

        fetch(url)
            .then((res) => res.json())
            .then((res) => setProducts(res.products || res))
            .catch(console.error);
    }, [location.search, keyword]);

    return (
        <Fragment>
            {keyword ? (
                <h1 className="text-center mt-4" id="products_heading">
                    Search Results for: "{keyword}"
                </h1>
            ) : (
                <h1 id="products_heading">Latest Products</h1>
            )}

            <section id="products" className="container-fluid mt-5 px-3">
                <div className="row">
                    <ProductCard products={products} />
                </div>
            </section>
        </Fragment>
    );
}

export default Home;


