
import logo from "../../img/mg1.png"
function Header({openSidebar}){
    return(
        <div className ="Sheader">
             <img src ={logo} alt="logo" className="Logo-img"/>
             
             <button onClick={openSidebar} className="open-btn">
                ☰
            </button>

           
        </div>
    );
}
export default Header;