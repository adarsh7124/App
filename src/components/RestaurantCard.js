import { IMG_URL } from "../utils/constants";//named import in named import we use {}

//props are basically arguments passed to the fun. components
//we can use props by 3 ways
//one is simply props.resName,props.cuisines
//second is destructure on the fly like
// const RestCard=({resName,Cuisines}) and we can directly use resname and cuisines
//third is like this
// const {resname} = props and we can use resName directly

const RestaurantCard = (props) => {
    const {resData} = props;
    const {name, cuisines, avgRating, cloudinaryImageId} = resData?.card?.card?.info;
    const deliveryTime = resData?.card?.card?.info?.sla?.deliveryTime;
    return (
        <div className="border rounded-xl border-black ">
            <img
                className="p-2 rounded-xl"
                alt="logo"
                src={IMG_URL + cloudinaryImageId
                }
            ></img>
            <div className="m-2 ">
                <div className="font-bold">{name}</div>
                <div className="">{cuisines.join(", ")}</div>
                <div className="flex justify-between">
                    <span>{avgRating} stars</span> <span>{deliveryTime} mins</span>
                </div>
            </div>
        </div>
    );
};

export const withAdsLabel = (RestaurantCard) => {
    return (props) =>{
        return (
            <div>
                <label className="absolute bg-black text-white">
                    Ad
                </label>
                <RestaurantCard {...props}/>
            </div>
        );
    };
};

export default RestaurantCard;