import RestaurantCard, { withAdsLabel } from "./RestaurantCard"; //Default import
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

//not using key(not acceptable) <<<< index as a key <<<<<<< unique id as a key
const Body = () => {
  //Local State Variable - Super powerFul variable
  //const [listOfRestaurants] is State Variable
  const [listOfRestaurants, setListOfRestaurants] = useState([]); //this is hooks-useState is hooks
  //hooks are basically a normal JS fn
  //setlistOfRestaurants is a parameter which set the value of listOfRestaurants like null or empty or any changes that has to be done

  //whenever State Variable updates, react triggers a Reconciliation cycle(component re-renders)
  const [filteredRestaurant, setfilteredRestaurant] = useState([]);

  const [searchText, setsearchText] = useState("Search Restaurants....");

  const RestaurantCardPromoted = withAdsLabel(RestaurantCard)

  //first body renders than useEffect renders
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=26.756449&lng=83.4196344&collection=83649&tags=layout_CCS_Biryani&sortBy=&filters=&type=rcv2&offset=0&page_type=null"
    );
    const json = await data.json();

    const cards = json?.data?.cards;
    const allRestaurants = cards.slice(3);

    setListOfRestaurants(allRestaurants);
    setfilteredRestaurant(allRestaurants);

  };

  // const status = useOnlineStatus();

  // if(!status)return<h1>Oops!!! Please check your Internet Connection!!!</h1>

  return listOfRestaurants.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="mx-8">
      <div className="flex my-4 h-8">
        <input className="border px-2"
          type="text"
          value={searchText}
          onChange={(e) => {
            setsearchText(e.target.value);
          }}
        />
        <button
          className="mx-2 px-4 cursor-pointer hover:bg-blue-200 border"
          onClick={() => {
            console.log(searchText);
            //Filter logic to change UI
            const filteredRestaurantName = listOfRestaurants.filter(
              (res) =>
                (res = res.card.card.info.name
                  .toLowerCase()
                  .includes(searchText.toLowerCase()))
            );
            setfilteredRestaurant(filteredRestaurantName);
          }}
        >
          Search
        </button>
        <button
          className="mx-2 px-4 cursor-pointer border hover:bg-blue-200"
          onClick={() => {
            const filteredRestaurants = listOfRestaurants.filter(
              (res) => res.card.card.info.avgRating > 3.7
            );
            setListOfRestaurants(filteredRestaurants);
          }}
        >
          Top Rated Restaurants
        </button>
      </div>

      <div className="flex flex-wrap gap-6">
        {filteredRestaurant.map((restaurant) => (
          <Link key={restaurant.card.card.info.id} to={"/restaurants/"+restaurant.card.card.info.id}>
            <div className="w-64">
              { restaurant.card.card.info.adTrackingId ? ( <RestaurantCardPromoted resData={restaurant}/> ) :
              ( <RestaurantCard resData={restaurant} /> )}
              
            </div>
          
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
