import React from "react";

const Review = ({ review }) => {
  return (
    <div className="bg-gray-200 p-5 space-y-3 rounded-xl">
      <img className="max-w-[100px] rounded-full" src={review.userImg} alt="" />
      <h3 className="text-4xl font-bold">{review.requestedBy}</h3>
      <div className="flex justify-between">
        <h2 className="text-2xl font-bold">{review.subject}</h2>
        <div className="flex items-center gap-3">
          <h2
            className={`text-xl font-semibold p-2 rounded-xl
                    ${
                      review.priority === "High"
                        ? "text-red-500 bg-red-100"
                        : review.priority === "Medium"
                        ? "text-yellow-500 bg-yellow-100"
                        : "text-green-500 bg-green-100"
                    }`}
          >
            {review.priority}
          </h2>
          <h2
            className={`text-xl font-semibold p-2 rounded-xl
                    ${
                      review.status === "Pending"
                        ? "text-red-500 bg-red-100"
                        : review.status === "Submitted"
                        ? "text-yellow-500 bg-yellow-100"
                        : "text-green-500 bg-green-100"
                    }`}
          >
            {review.status}
          </h2>
        </div>
      </div>
      <p className="text-xl">{review.description}</p>
    </div>
  );
};

export default Review;
