import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import Login from "../pages/Login";
import SignUP from "../pages/SignUP";
import Adminpanel from "../pages/Adminpanel";
import AllUsers from "../pages/AllUsers";
import AllHotels from "../pages/AllHotels";
import HotelDetails from "../components/HotelDetails";
import SearchPage from "../pages/SearchPage";
import AllAds from "../pages/AllAds";






const router  = createBrowserRouter([
    {
        path : "/",
        element : <App/>,
        children: [
            {
                path: "",
                element: <Home/>
            },
            {
                path: "login",
                element : <Login/>
            },
            { path:"/hotels/:id" ,element:<HotelDetails />},
            
            {
                path: "sign-up",
                element: <SignUP/>
            },
            {
                path:"search",
                element : <SearchPage/>
            },
            {
                path: "admin-panel",
                element: <Adminpanel/>,
                children:[
                    {
                        path: "all-users",
                        element: <AllUsers/>
                    },
                    {
                        path: "all-hotels",
                        element: <AllHotels/>
                    },
                    {
                        path: "all-ads",
                        element: <AllAds/>
                    },
                ]
            },
          

        ]
        
    }
])

export default router