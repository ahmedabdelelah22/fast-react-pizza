import { useState } from "react";
import { Form,  redirect, useActionData, useNavigation } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import Button from "../../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { getCart} from "../cart/cartSlice";
import EmptyCart from "../cart/EmptyCart";
import { getTotalPrice } from "../cart/cartSlice";
import { formatCurrency } from "../../utils/helpers";
import { fetchAddress } from "../user/userSlice";

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str
  );


function CreateOrder() {
 const navigation =  useNavigation();
 const isSubmitting = navigation.state === "submitting";
 const [withPriority, setWithPriority] = useState(false);
 const formErrors = useActionData();
    const {userName,position,address,status: addressStatus , error : errorAdrress} = useSelector((state)=>state.user)
    const isLoadingAddress = addressStatus === "loading"
  const dispatch = useDispatch();
   const cart = useSelector(getCart);
   const totalCartPrice = useSelector(getTotalPrice)
   const priorityPrice = withPriority ? totalCartPrice * 0.2 : 0;
   const totalPrice = totalCartPrice + priorityPrice;
   if(!cart.length) return <EmptyCart />



  return (
    <div className="px-4 py-6">
      <h2 className="text-xl font-semibold mb-8">Ready to order ? let is go!</h2>
      <Form method="POST" >
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <label className="sm:basis-40">First Name</label>
          <div className="grow">
          <input type="text" name="customer"  defaultValue={userName}required className="input "/>
          </div>
        </div>

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <label  className="sm:basis-40">Phone number</label>
          <div className="grow">
            <input type="tel" name="phone" required className="input "/>
                    {formErrors?.phone && <p className="mt-2 text-xs text-red-700 ml-5 bg-red-100 rounded-md p-2" >{formErrors.phone}</p>}

          </div>
        </div>

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3 ">
          <label  className="sm:basis-40">Address</label>
          <div className="grow relative">
            <input type="text" name="address" required 
              className="input " defaultValue={address} disabled={isLoadingAddress}
            />
             
{ !address &&  <span className="absolute right-[5px] top-1/2 -translate-y-1/2">
               <Button disabled={isLoadingAddress} type="small" onClick={(e)=> {
                  e.preventDefault()
                  dispatch(fetchAddress())}}>get position </Button>
</span>} 
          </div>
           {addressStatus === 'error' && <p className="mt-2 text-xs text-red-700 ml-5 bg-red-100 rounded-md p-2" >{errorAdrress}</p>}

       
        </div>

        <div className="mb-12 flex flex-row items-center gap-3">
          <input
          className="h-6 w-6 accent-yellow-400 focus:outline-none focus:ring
           focus:ring-yellow-400 focus:ring-offset-2"
            type="checkbox"
            name="priority"
            id="priority"
            value={withPriority }
            onChange={(e) => setWithPriority(e.target.checked) }
  
          />
          <label htmlFor="priority">Want to yo give your order priority?</label>
        </div>

        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)}/>
                    <input type="hidden" name="position" value={position.latitude && position.longitude ?`${position.latitude},${position.longitude}` : ""}/>

          <Button  type = "primary" disabled={isSubmitting || isLoadingAddress}>{ isSubmitting ? "palcing order..." : `Order now ${formatCurrency(totalPrice)}`}</Button>
        </div>
      </Form>
    </div>
  );
}

export async function Action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
    console.log(data);

  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "true",
  }
  console.log(order);
  
  const errors = {};
  if(!isValidPhone(order.phone)) errors.phone = "Phone number is not valid";
  if(Object.keys(errors).length > 0) return errors;

  // submit the order
  // redirect to order page   


const newOrder = await createOrder(order);

  return redirect(`/order/${newOrder.id}`);

  
}
export default CreateOrder;
