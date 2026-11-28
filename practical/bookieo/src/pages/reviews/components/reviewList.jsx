import React from "react";
import useFetch from "../../../hooks/useFetch";

export default function ReviewList() {
  const { isError, isLoading, data } = useFetch(
    "https://6b0abcd5ad1cde812114266f.mockapi.io/reviewData",
  );

  // Loading
  if (isLoading) {
    return <h1>loading..</h1>;
  }

  // Error
  if (isError) {
    return <h1>Something went to wrong!</h1>;
  }
  return (
    <section style={{ marginTop: "15px" }}>
      <h3>User Reviews : </h3>
      <>
        {data?.map((review) => (
          <div style={{ marginTop: "5px" }}>
            <p>{review.feedback}</p>
            <span>{review.name}</span>
          </div>
        ))}
      </>
    </section>
  );
}
