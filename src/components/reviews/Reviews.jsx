import React, { use } from "react";
import Review from "./Review";

const Reviews = ({ reviewerPromise }) => {
  const reviewers = use(reviewerPromise);
  return (
    <div className="container mx-auto mt-10">
      <div className="grid grid-cols-3 gap-5">
        {reviewers.map((review) => (
          <Review key={review.ticketId} review={review} />
        ))}
      </div>
    </div>
  );
};

export default Reviews;
