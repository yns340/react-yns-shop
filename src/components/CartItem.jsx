import { Trash, ChevronLeft, ChevronRight } from "lucide-react";
import { useCart } from "../contexts/CartContext";

export default function CartItem({ item }) {
  const { addToCart, decreaseQuantity, removeFromCart } = useCart();

  return (
    <div className="w-full h-[10vh] rounded-lg border-4 border-amber-500 px-4 grid grid-cols-5">
      {/* Ürün görseli */}
      <div className="place-self-center h-[8vh] w-[8vh] flex items-center justify-center rounded-md">
        <img src={item.images[0]} alt="product image" />
      </div>

      {/* Başlık */}
      <span className="place-self-center text-center">{item.title}</span>

      {/* Adet butonları */}
      <div className="place-self-center bg-amber-500 w-[7vw] rounded-2xl flex items-center justify-center gap-2 px-2 py-1">
        <ChevronLeft
          onClick={() => decreaseQuantity(item.id)}
          className="cursor-pointer hover:bg-[#00000029] rounded-lg"
        />
        <span className="bg-white px-3 py-1 rounded-2xl text-sm">
          {item.quantity}
        </span>
        <ChevronRight
          onClick={() => addToCart(item)}
          className="cursor-pointer hover:bg-[#00000029] rounded-lg"
        />
      </div>

      {/* Fiyat */}
      <span className="place-self-center text-center">${item.price}</span>

      {/* Silme butonu */}
      <div className="place-self-center flex justify-center">
        <Trash
          onClick={() => removeFromCart(item.id)}
          className="cursor-pointer hover:text-amber-600"
        />
      </div>
    </div>
  );
}
