import { ShoppingBasket, ReceiptText, Star } from "lucide-react";
import { useCart } from "../contexts/CartContext"; // ekle

export default function ItemTab({ handleClick, product }) {
  const { addToCart, cartItems } = useCart(); // hook'u kullan
  const isInCart = product
    ? cartItems.some((item) => item.id === product.id && item.isOnCart)
    : false;

  return (
    <div className="w-[50vh] h-[60vh] grid grid-rows-[3fr_2fr_1fr] border-3 border-amber-500 rounded-lg group hover:shadow-[0_0_30px_rgba(251,191,36)] transition-shadow duration-300 ease-in-out">
      <div className="flex justify-center items-center overflow-hidden">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="bg-amber-500/60 group-hover:bg-amber-500 grid grid-cols-[1fr_1fr]">
        <div className="flex flex-col justify-center items-start pl-10 gap-2">
          <span className="text-xl font-bold">{product.title}</span>
          <div className="flex flex-row gap-1">
            <Star />
            {product.rating}
          </div>
          <span className="rounded-lg p-2 bg-black text-white">
            {product.stock} in stock
          </span>
        </div>

        <div className="flex flex-col justify-center items-end pr-10 gap-2">
          <span className="text-xl font-bold"> ${product.price}</span>
          <span className="rounded-lg p-2 bg-black text-white">
            %{product.discountPercentage} Off
          </span>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_1fr]">
        <div className="flex justify-start items-center pl-10">
          <div
            onClick={handleClick}
            className="p-4 border-1 border-black rounded-lg flex flex-row gap-2 cursor-pointer hover:bg-[#00000017]"
          >
            <ReceiptText />
            <span>View Details</span>
          </div>{" "}
        </div>
        <div className="flex justify-end items-center pr-10">
          <div
            onClick={() => addToCart(product)}
            disabled={isInCart}
            className={`p-4 rounded-lg flex flex-row gap-2 ${
              isInCart
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-amber-500 hover:bg-amber-600 cursor-pointer"
            }`}
          >
            <div>{isInCart ? "" : <ShoppingBasket />}</div>
            <span>{isInCart ? "Already on Cart" : "Add to Cart"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
