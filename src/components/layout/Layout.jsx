import { Outlet } from "react-router-dom";
import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

function Layout(){
   const[SidebarOpen,setSidebarOpen] = useState(false);

    return (
   <div className="Layout">
    <Header openSidebar ={ ()=> setSidebarOpen(true)}/>

    <div className ="Layout-body">
        {SidebarOpen &&( <Sidebar closeSidebar = { ()=> setSidebarOpen(false)}/>
    )}
    
     <div className="Scontent">
     <Outlet/>
         
   </div>
   </div>
   </div>
);
}
export default Layout;