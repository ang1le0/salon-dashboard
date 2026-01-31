import { Routes , Route} from "react-router-dom";
import Layout from "./components/layout/Layout";
import Products from "./components/pages/Products";
import Login from "./components/auth/Login";
import Booking from "./components/pages/Booking";
import Home from "./components/layout/Home";
import ProductsSearch from "./components/pages/ProductsSearch";
import "./App.css"

function App(){
  return( 
 
    <Routes>
      <Route path ="/" element={<Login/>}/>
      
      
            <Route element={<Layout/>}>
            <Route path="/home" element={<Home/>} />
            <Route path="/Products" element={<Products/>} />
            <Route path= "/booking" element={<Booking/>}/>
            <Route path="/search" element={<ProductsSearch/>}/>
           </Route>
  
          </Routes>
       
  )
}
  

export default App;
