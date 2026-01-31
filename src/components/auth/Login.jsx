import { useState } from "react";
import {useNavigate} from "react-router-dom";
function Login(){
    
    const navigate = useNavigate();
    
    const [email , setEmail]=useState("");
    const [password , setPassword]=useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error , setError]=useState("");

    const correctEmail = "admin@gmail.com";
    const correctPassword ="123450";

    const handleLogin = () => {
        if (email === correctEmail && password === correctPassword){
            setError("");
            navigate("/home")
        } else{
            setError("الايميل أو كلمة المرور غير صحيحة ");
        }
    };
    
    return (
        <div className ="login-page">
            <div className ="login-card">
                <h2>تسجيل الدخول</h2>

                <input
                type="email"
                placeholder = "admin@gmail.com"
                className ="login-input"
                value ={email}
                onChange={(e)=> setEmail(e.target.value)}/>
               

                <div className = "password-wrapper">
                    <input 
                    type={showPassword ? "text" : "password"}
                    placeholder ="123450"
                    className = "login-input"
                    value ={password}
                    onChange={(e)=> setPassword(e.target.value)}/>

                   <button
  type="button"
  className="show-pass-btn"
  onClick={() => setShowPassword(!showPassword)}
>
  {showPassword ? (
    // عين مفتوحة
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M1.5 12s4-7.5 10.5-7.5S22.5 12 22.5 12s-4 7.5-10.5 7.5S1.5 12 1.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    // عين مغلقة
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 3l18 18" />
      <path d="M10.6 10.6A2.9 2.9 0 0012 15a3 3 0 003-3 2.9 2.9 0 00-.6-1.8" />
      <path d="M6.2 6.2C3.5 8.5 1.5 12 1.5 12s4 7.5 10.5 7.5a10.8 10.8 0 005.8-1.7" />
    </svg>
  )}
</button>
                </div>
                {error && <p className="error-text">{error}</p>}

                <button className ="login-btn"
                onClick={handleLogin}>دخول</button>
            </div>
        </div>
    );
}

export default Login;