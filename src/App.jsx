import { Barcode, ShoppingBasket, Moon } from "lucide-react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import ItemTab from "./components/ItemTab";
import { useEffect, useState } from "react";
import { useCart } from "./contexts/CartContext";

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const { cartItems } = useCart();

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok!");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data.products); // veriyi kaydet
      })
      .catch((err) => {
        setError(err.message); // hatayı kaydet
      });
  }, []);

  if (error) {
    console.log(error);
  }

  const isRoot = location.pathname === "/";

  function handleClick(item, key) {
    if (item === "item") {
      navigate(`item/${key}`);
    }
    if (item === "cart") navigate("/cart");
  }

  function toMainPage() {
    navigate("/");
  }

  return (
    <div className="h-full w-full">
      <div className="h-[10vh] w-full bg-amber-500 flex flex-row justify-between items-center p-16">
        <div
          onClick={toMainPage}
          className="flex flex-row gap-2 items-center p-4 hover:bg-[#0000001d] rounded-lg cursor-pointer"
        >
          <Barcode className="h-12 w-12 text-white" />
          <span className="text-2xl font-bold text-white">YNS SHOP</span>
        </div>
        <div className="flex flex-row gap-8 items-center p-4">
          <div
            className="relative cursor-pointer"
            onClick={() => handleClick("cart")}
          >
            <ShoppingBasket className="h-12 w-12 text-white hover:bg-[#0000001d] rounded-lg p-2" />
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-black text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartItems.length}
              </span>
            )}
          </div>
          <Moon className="h-12 w-12 text-white cursor-pointer hover:bg-[#0000001d] rounded-lg p-2" />
        </div>
      </div>
      <div className="h-[87vh] w-full overflow-y-auto p-8">
        {isRoot ? (
          <div className="flex flex-col gap-8 px-12">
            <span className="text-5xl font-bold">Items</span>
            <div className="grid grid-cols-3 gap-x-8 gap-y-8">
              {products.map((product) => (
                <ItemTab
                  key={product.id}
                  handleClick={() => handleClick("item", product.id)}
                  product={product}
                />
              ))}
            </div>
          </div>
        ) : (
          <Outlet />
        )}
      </div>
    </div>
  );
}

export default App;
