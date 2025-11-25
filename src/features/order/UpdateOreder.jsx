import { useFetcher } from "react-router-dom";
import Button from "../../ui/Button";
import { updateOrder } from "../../services/apiRestaurant";

function UpdateOreder () {
    const fetcher = useFetcher()
    return (
        <fetcher.Form method="POST" className="text-right">
       <Button type="primary">Make Priority</Button>
       </fetcher.Form>
    );
}

export default UpdateOreder;


export async function Action({params}) {
   try {
  const data = { priority: true };
  await updateOrder(params.orderId, data);
  return null;
} catch (error) {
  console.error("Failed to update order:", error);
  throw new Response("Server Error", { status: 500 });
}

}