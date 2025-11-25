import {increaseItemQuantity , decreadeItemQuantity} from "../cart/cartSlice"
import { useDispatch } from "react-redux";
import Button from "../../ui/Button";


function UpdateItemQuantity ({pizzaId , quantity}) {
      const dispatch = useDispatch()
    return (
        <div  className="flex items-center gap-2">
             <Button type="round" onClick={()=>  dispatch(decreadeItemQuantity({ pizzaId }))}>-</Button>
          <span className="text-sm">{quantity}</span>
          <Button type="round" onClick={()=> dispatch(increaseItemQuantity({ pizzaId }))}>+</Button>
        </div>
    );
}

export default UpdateItemQuantity;
