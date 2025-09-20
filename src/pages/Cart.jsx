import { useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useCart } from "../contexts/CartContext";

export default function Cart() {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="w-full h-[80vh] p-16 flex flex-col gap-8">
      <span className="text-4xl font-bold">Your Cart</span>
      <div className="h-0 border-1" />
      <div className="h-[70%] overflow-y-scroll p-4">
        {cartItems.length === 0 ? (
          <span className="flex justify-center items-center text-xl italic text-gray-500">
            Cart is empty..
          </span>
        ) : (
          <div className="flex flex-col gap-4">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>

      <div className="h-[15%] bg-[#00000016] rounded-lg flex flex-row justify-between items-center p-4">
        <div className="flex flex-row items-center gap-2">
          <span className="font-bold text-2xl">Total:</span>
          <span className="text-2xl">${total.toFixed(2)}</span>
        </div>

        <div className="flex flex-row gap-6 items-center">
          <div
            onClick={() => navigate("/")}
            className="bg-amber-500 rounded-lg p-2 text-white hover:bg-amber-600 cursor-pointer"
          >
            Continue Shopping
          </div>
          <div
            onClick={() => clearCart()}
            className="bg-red-700 rounded-lg p-2 text-white hover:bg-red-800 cursor-pointer"
          >
            Remove All
          </div>
          <div
            onClick={() =>
              window.open(
                "https://youtube.com/watch?v=Ct6BUPvE2sM&themeRefresh=1",
                "_blank"
              )
            }
            className="bg-green-700 rounded-lg p-2 text-white hover:bg-green-800 cursor-pointer"
          >
            Proceed to Pay
          </div>
        </div>
      </div>
    </div>
  );
}
