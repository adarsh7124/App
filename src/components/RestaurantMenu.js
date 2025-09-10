import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";

const RestaurantMenu = ()=>{
    const {resId} = useParams();
    //we are using our own customHooks
    const resInfo = useRestaurantMenu(resId);

    if(resInfo === null) return <Shimmer />;

    const {name,avgRating,costForTwoMessage}=resInfo?.cards[2]?.card?.card?.info||{};   
    const {itemCards}=resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card||{};
    console.log(itemCards);
    return(
        <div>
            <h1>{name}</h1>
            <h3>{avgRating} stars</h3><h3>{costForTwoMessage}</h3>
                <ul>
                {itemCards.map((item) => (
                    <li key={item.card.info.id}>
                        {item?.card?.info?.name} - Rs{item?.card?.info?.price/100||item?.card?.info?.defaultPrice/100}
                    </li>
                    ))}
                </ul>
            
            {/* if(categories){
                <ul>
                {categories.map((categ) => (
                    <li key={categ.itemCards.card.info.id}>
                        {item?.card?.info?.name} - Rs{item?.card?.info?.price/100}
                    </li>
                    ))}
                </ul>
            } */}
        </div>
    );
}

export default RestaurantMenu;