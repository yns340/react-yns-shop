import { Star } from "lucide-react";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

export default function DetailPage() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [activeTab, setActiveTab] = useState("details");

  const { id } = useParams();

  const { addToCart, cartItems } = useCart();

  const isInCart = product
    ? cartItems.some((item) => item.id === product.id && item.isOnCart)
    : false;

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Ürün bulunamadı");
        }
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
        console.error(err);
      });
  }, [id]);

  // Loading durumu
  if (loading) {
    return (
      <div className="w-full h-[95%] flex justify-center items-center">
        <div className="text-2xl font-semibold text-amber-600">Loading...</div>
      </div>
    );
  }

  // Hata durumu
  if (error) {
    return (
      <div className="w-full h-[95%] flex justify-center items-center">
        <div className="text-2xl font-semibold text-red-600">Hata: {error}</div>
      </div>
    );
  }

  // Ürün bulunamadı durumu
  if (!product) {
    return (
      <div className="w-full h-[95%] flex justify-center items-center">
        <div className="text-2xl font-semibold text-gray-600">
          Ürün bulunamadı
        </div>
      </div>
    );
  }

  function renderContent(tab) {
    switch (tab) {
      case "details":
        return (
          <div className="p-4 flex flex-col gap-6">
            <div className="font-bold text-xl">Product Details</div>
            <div className="w-full h-[0vh] border-2" />
            <div className="flex flex-col gap-2">
              <div className="flex flex-row gap-1">
                <span className="font-bold">Brand:</span>
                {product.brand}
              </div>

              <div className="flex flex-row gap-1">
                <span className="font-bold">SKU:</span>
                {product.sku}
              </div>

              <div className="flex flex-row gap-1">
                <span className="font-bold">Dimensions:</span>
                {product.dimensions.width} x {product.dimensions.height} x{" "}
                {product.dimensions.depth}
              </div>

              <div className="flex flex-row gap-1">
                <span className="font-bold">Warranty:</span>
                {product.warrantyInformation}
              </div>
            </div>
          </div>
        );

      case "shipping":
        return (
          <div className="p-4 flex flex-col gap-6">
            <div className="font-bold text-xl">Shipping Details</div>
            <div className="w-full h-[0vh] border-2" />
            <div className="flex flex-col gap-2">
              <div className="flex flex-row gap-1">
                <span className="font-bold">Shipping:</span>
                {product.shippingInformation}
              </div>

              <div className="flex flex-row gap-1">
                <span className="font-bold">Return Policy:</span>
                {product.returnPolicy}
              </div>
            </div>
          </div>
        );

      case "reviews":
        return (
          <div className="p-4 flex flex-col gap-6">
            <div className="font-bold text-xl">Reviews</div>
            <div className="w-full h-[0vh] border-2" />
            <div>
              {product.reviews.map((review) => (
                <div className="flex flex-col gap-2 py-4">
                  <span className="font-bold text-xl">
                    {review.reviewerName}
                  </span>
                  <div className="flex flex-row gap-4">
                    <div className="flex flex-row items-center gap-1">
                      <Star />
                      {review.rating}
                    </div>
                    --
                    <span>{review.comment}</span>
                    --
                    <span className="italic text-gray-600">
                      {new Date(review.date).toLocaleDateString("tr-TR")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
    }
  }

  return (
    <div className="w-full h-[95%] p-4 grid grid-cols-2 gap-x-4">
      <div className="h-[80vh] overflow-y-scroll items-center py-4">
        <div className="flex flex-col gap-8 justify-center items-center">
          {product.images.map((image, index) => (
            <div
              key={index}
              className="border-4 border-amber-500 rounded-lg w-[60vh] h-[60vh] flex justify-center items-center"
            >
              <img src={image} alt="product image" />
            </div>
          ))}
        </div>
      </div>

      <div className="h-[80vh] border-amber-500 border-3 rounded-lg flex flex-col p-4 gap-4">
        <span className="text-5xl font-bold">{product.title}</span>
        <span className="w-full italic text-gray-600">
          {product.description}
        </span>
        <div className="flex items-center justify-start gap-5">
          <span className="text-3xl font-bold">$ {product.price}</span>
          <span className="rounded-lg px-4 py-1 bg-black text-white">
            %{product.discountPercentage} Off
          </span>
        </div>
        <div className="flex flex-row gap-2">
          <Star />
          <span>({product.rating})</span>
        </div>
        <div className="py-2">
          <span className="rounded-lg p-2 bg-[#00000071] text-white">
            {product.stock} in Stock
          </span>
        </div>
        <div
          onClick={() => addToCart(product)}
          disabled={isInCart}
          className={`flex flex-row justify-center items-center rounded-lg py-2 ${
            isInCart
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-amber-500 hover:bg-amber-600 cursor-pointer"
          }`}
        >
          <span>{isInCart ? "Already on Cart" : "Add to Cart"}</span>
        </div>
        <div className="grid grid-cols-3 py-4">
          <div
            onClick={() => setActiveTab("details")}
            className={`place-self-center border-3 border-amber-500 hover:border-black hover:bg-[#00000029] py-2 px-8 rounded-lg cursor-pointer
          ${
            activeTab === "details"
              ? "bg-amber-600 border-black hover:bg-amber-600 text-white"
              : ""
          }`}
          >
            Details
          </div>
          <div
            onClick={() => setActiveTab("shipping")}
            className={`place-self-center border-3 border-amber-500 hover:border-black hover:bg-[#00000029] py-2 px-8 rounded-lg cursor-pointer
          ${
            activeTab === "shipping"
              ? "bg-amber-600 border-black hover:bg-amber-600 text-white"
              : ""
          }`}
          >
            Shipping
          </div>
          <div
            onClick={() => setActiveTab("reviews")}
            className={`place-self-center border-3 border-amber-500 hover:border-black hover:bg-[#00000029] py-2 px-8 rounded-lg cursor-pointer
          ${
            activeTab === "reviews"
              ? "bg-amber-600 border-black hover:bg-amber-600 text-white"
              : ""
          }`}
          >
            Reviews
          </div>
        </div>

        <div className="h-[25vh] overflow-y-scroll">
          {renderContent(activeTab)}
        </div>
      </div>
    </div>
  );
}
