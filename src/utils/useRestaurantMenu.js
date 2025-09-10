import { useEffect, useState } from "react";
import { MENU_API } from "./constants";

//we are making our own custom Hooks to make our code look more modular and we can just use it where ever we want
const useRestaurantMenu = (resId) =>{

    const [resInfo,setResInfo] = useState(null);

    useEffect(()=>{
        fetchData();
    },[]);

    const fetchData = async() => {
        const data = await fetch(MENU_API + resId);
        const json = await data.json();
        setResInfo(json.data);
        console.log(resInfo);
    }

    return resInfo;
}

export default useRestaurantMenu;