import React, { useContext, useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import "./rating.css"; 
import ChatService from "../../services/ChatService";

const Rating = ({session_id,ratingItem,conversation_id }) => {
  const [rating, setRating] = useState({
    conversation_id: conversation_id,
    session_id: session_id,
    rating: ratingItem
  });
  const [hover, setHover] = useState(0);

  const handleStarClick = (selectedRating) => {
    setRating((prev) => ({ ...prev, rating: selectedRating }));
      ChatService.addRating({ ...rating, rating: selectedRating }).then((response) => {
        if (response.data.status === 200) {
          setRating((prev) => ({ ...prev, rating: response.data.data.rating }));
        }
      }).catch((error)=>{
        toast(error.response.data.msg);
      });
  };

  return (
    <div className="star-rating">
      {[...Array(5)].map((star, index) => {
        const ratingValue = index + 1;

        return (
          <label key={index+1}>
            <input
              type="radio"
              name="rating"
              value={rating.rating}
              checked={rating.rating}
              onChange={() => handleStarClick(ratingValue)}
              style={{ visibility: "hidden", margin: "0", padding: "0" }}
            />
            <FaStar
              className="star"
              color={
                ratingValue <= (hover || rating.rating || parseInt(ratingItem)) ? "#ffc107" : "#ccc"
              }
              size={20}
              onMouseEnter={() => setHover(ratingValue)}
              onMouseLeave={() => setHover(0)}
            />
          </label>
        );
      })}
    </div>
  );
};

export default Rating;
