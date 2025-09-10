import { useState } from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Header = () => {
    const [btnName,setbtnName] = useState("Login");
    console.log(btnName);
    const onlineStatus = useOnlineStatus();

    return (
        <div className="flex m-2 justify-between border border-black">
            <div className="w-40">
                <img
                    className="logo"
                    src={LOGO_URL}
                    alt="logoq"
                ></img>
            </div>
            <div className="">
                <ul className="flex m-4 p-4">
                    <li className="px-4">Status :{onlineStatus ? "✔" : "🔴"}</li>
                    <li className="px-4"><Link to={"/"}>Home</Link></li>
                    <li className="px-4"><Link to={"/about"}>About</Link></li>
                    <li className="px-4"><Link to={"/contact"}>Contact</Link></li>
                    {/* Suppose we have to make a grocery store also but it will make our app slow so we introduce lazy loading concept it keeps the grocery code apart from the main code until grocery has been loaded */}
                    <li className="px-4"><Link to={"/grocery"}>Grocery</Link></li>
                    <li className="px-4">Cart</li>
                    <button className="border px-4 py-1 mb-5 rounded cursor-pointer" onClick={()=>{
                        //this is conditional rendering
                        btnName==="LogIn" ? setbtnName("LogOut") : setbtnName("LogIn");
                    }}>{btnName}</button>
                </ul>
            </div>
        </div>
    );
};

export default Header;