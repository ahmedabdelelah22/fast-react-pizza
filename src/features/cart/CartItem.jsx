import { formatCurrency } from "../../utils/helpers";
import UpdateItemQuantity from "./UpdateItemQuantity";
import DeleteItem from "./DeleteItem";
function CartItem({ item }) {
  const { pizzaId, name, quantity, totalPrice  } = item;
 


  return (
    <li className="py-3 sm:flex sm:items-center sm:justify-between">
      <p className="mb-1 sm:mb-0">
        {quantity}&times; {name}
      </p>
      <div className="mt-1 flex items-center justify-between sm:gap-6">

  {/* Prices */}
        <p className="text-sm font-bold">{formatCurrency(totalPrice)}</p>
        {/* Quantity controls */}
        <UpdateItemQuantity quantity={quantity} pizzaId={pizzaId}/>
        {/* Delete */}
        <DeleteItem pizzaId={pizzaId} />         
      </div>
    </li>
  );
}

export default CartItem;
