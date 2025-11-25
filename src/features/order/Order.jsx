// Test ID: IIDSAT
import { useFetcher, useLoaderData } from "react-router-dom";
import { getOrder } from "../../services/apiRestaurant";
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../../utils/helpers";
import OrderItem from "./OrderItem";
import { useEffect } from "react";
import UpdateOreder from "./UpdateOreder";



function Order() {
  const  order = useLoaderData();
  const fetcher = useFetcher()

  useEffect(()=>{
    if(!fetcher.data && fetcher.state === "idle")fetcher.load("/menu")
  },[fetcher])
console.log(fetcher.data)
  // Everyone can search for all orders, so for privacy reasons we're gonna gonna exclude names or address, these are only for the restaurant staff
  const {
    id,
    status,
    priority,
    priorityPrice,
    orderPrice,
    estimatedDelivery,
    cart,
  } = order;
  const deliveryIn = calcMinutesLeft(estimatedDelivery);

  return (
    <div className="px-4 py-6 space-y-8">
      <div  className="flex gap-2 flex-wrap items-center justify-between">
        <h2 className="text-xl font-semibold">Order #{id} status</h2>

        <div className="text-sm font-medium  space-x-3">
          {priority && <span className="rounded-full bg-red-500 
          px-3 py-1 text-sm font-semibold uppercase
          text-red-50 tracking-wide">Priority</span>}
          <span
          className="rounded-full bg-green-500 
          px-3 py-1 text-sm font-semibold uppercase
          text-green-50 tracking-wide">{status} order</span>
        </div>
      </div>

      <div className="flex  flex-wrap items-center justify-between gap-2 bg-stone-200 px-6 py-5 rounded-md">
        <p className="font-medium">
          {deliveryIn >= 0
            ? `Only ${calcMinutesLeft(estimatedDelivery)} minutes left 😃`
            : "Order should have arrived"}
        </p>
        <p className="font-xs text-stone-500">(Estimated delivery: {formatDate(estimatedDelivery)})</p>
      </div>
         <ul className= "divide-y divide-stone-200 border-y border-stone-200" >
        {cart.map((item) => (
        <OrderItem key={item.pizzaId} item={item} ingredients={fetcher.data?.find((el)=> el.id === item.pizzaId)?.ingredients ??[]} isLoadingIngredients={fetcher.state === "loading"}/>  
        ))} 
         </ul>
      <div className="space-y-2 bg-stone-200 p-6 rounded-md">
        <p className="text-stone-600 text-sm font-medium">Price pizza: {formatCurrency(orderPrice)}</p>
        {priority && <p className="text-stone-600 text-sm font-medium">Price priority: {formatCurrency(priorityPrice)}</p>}
        <p className="font-bold">To pay on delivery: {formatCurrency(orderPrice + priorityPrice)}</p>
      </div>
      {!priority && <UpdateOreder order={order}/>}
    </div>
  );
}
export async function Loader({ params }) {
  const order = await getOrder(params.orderId);
  return order;
}
export default Order;


