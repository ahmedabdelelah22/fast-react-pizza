import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Home from "./ui/Home";
import Error from "./ui/Error";
import Menu , {Loader as menuLoader} from "./features/menu/Menu"; 
import Cart from "./features/cart/Cart"; 
import Order , {Loader as orderLoader} from "./features/order/Order"; 
import CreateOrder , {Action as createOrederAction} from "./features/order/CreateOrder"; 
import AppLayout from "./ui/AppLayout";
import { Action as updateOrderAction} from "./features/order/UpdateOreder";



const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement:<Error />,
    children: [
  { path: "/",element: <Home />},
  { path: "/menu",element: <Menu /> , loader: menuLoader ,   errorElement:<Error />,},
  { path: "/cart",element: <Cart />},
  { path: "/order/new",element: <CreateOrder /> , action: createOrederAction , errorElement:<Error />,},
  { path: "/order/:orderId",element: <Order /> , loader: orderLoader ,action:updateOrderAction},
    ]
  }
  ])

function App() {
  return <RouterProvider  router={router} />
}

export default App
