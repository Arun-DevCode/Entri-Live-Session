import React, { useState } from "react";
import ReviewList from "./components/reviewList";

export default function ReviewsPage() {
  const [review, setReview] = useState({
    name: "",
    feedback: "",
  });

  const handleReview = (event) => {
    const name = event.target.name;
    const val = event.target.value;

    // Dynamic
    setReview((prev) => ({ ...prev, [name]: val }));
  };

  const handleReviewSubmit = async () => {
    try {
      const res = await fetch(
        "https://6b0abcd5ad1cde812114266f.mockapi.io/reviewData",
        {
          method: "POST",
          headers: {
            "Content-type": "application/json",
          },
          body: JSON.stringify(review),
        },
      );
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div style={{ margin: "12px" }}>
      <form action="#">
        {/* Name */}
        <div>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            onChange={(e) => handleReview(e)}
            name="name"
          />
        </div>
        {/* Feedback */}
        <div>
          <label htmlFor="feedback">Feedback</label>
          <textarea
            type="text"
            placeholder="Your Message"
            name="feedback"
            onChange={(e) => handleReview(e)}
          />
        </div>

        {/* Submission */}
        <button
          style={{ backgroundColor: "blue" }}
          onClick={handleReviewSubmit}
        >
          Submit Review
        </button>
      </form>

      {/* Review List */}
      <ReviewList />
    </div>
  );
}
