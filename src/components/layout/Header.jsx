
function Header({openSidebar}){
    return(
        <div className ="Sheader">
             <img src ="src\img\mg1.png" alt="logo" className="Logo-img"/>
             
             <button onClick={openSidebar} className="open-btn">
                ☰
            </button>

           
        </div>
    );
}
export default Header;