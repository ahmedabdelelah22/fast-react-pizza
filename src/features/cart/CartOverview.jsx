import { Link } from "react-router-dom"
import { useSelector } from "react-redux";
import { getTotalPrice, getTotalQuantity } from "./cartSlice";
function CartOverview() {
  //const cart = useSelector((state)=>state.cart.itemList)
//   const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
// const totalPrice = cart.reduce((sum, item) => sum + item.totalPrice, 0);
const totalQuantity = useSelector(getTotalQuantity)
const totalPrice = useSelector(getTotalPrice)
if(!totalQuantity)return null;
// if(setShowCart) return null;
  return (
    <div className="bg-stone-800 text-white px-4 py-4  flex justify-between items-center  sm:px-6 text-sm sm:text-base">
      <p className="font-semibold text-stone-300 uppercase space-x-4 sm:space-x-6" >
        <span>{totalQuantity} pizzas</span>
        <span>${totalPrice}</span>
      </p>
      <Link to='/cart'>Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;












