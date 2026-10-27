import { useState } from "react";
import { CDN_URL } from "../utils/constant";

  const RestaurantCard = (props) => {
  const { resData } = props;

  const {
    cloudinaryImageId,
    name,
    avgRating,
    cuisines,
    costForTwo,
    deliveryTime,
  } = resData?.data || {};

  const [imageError, setImageError] = useState(false);

  return (
    <div className="res-card" style={{ backgroundColor: "#f0f0f0" }}>
      <img
        className="res-logo"
        alt={name || "Restaurant"}
        src={
          cloudinaryImageId && !imageError
            ? `${CDN_URL}${cloudinaryImageId}`
            : "https://placehold.co/508x320?text=Restaurant"
        }
        onError={() => setImageError(true)}
      />

      <h3>{name}</h3>
      <h4>{cuisines?.join(", ")}</h4>
      <h4>{avgRating} stars</h4>
      <h4>₹{costForTwo / 100} FOR TWO</h4>
      <h4>{deliveryTime} minutes</h4>
    </div>
  );
};
 export default RestaurantCard;