import { Link } from "react-router-dom";

function Sidebar({closeSidebar}){
    return(
       <div className ="Ssidebar">
        <button onClick={closeSidebar} className="close-btn">
                ☰
            </button>

            <ul className ="Slist">

              <li><Link to = "/home">الرئيسية 🏠</Link> </li>

              <li> <Link to ="/products">خدماتنا 💇‍♀️</Link></li>

              <li><Link to ="/booking">حجز موعد 📅</Link></li>
              <li>الدفع💳</li>
              <li>حسابي 👤</li>
              <li>تواصلي معنا 📞</li>
              <li><Link to ="/search">المنتجات🧴</Link> </li>
              <li><Link to = "/">تسجيل الخروج 🚪</Link></li>
            </ul>
       </div>
    );


}

export default Sidebar;