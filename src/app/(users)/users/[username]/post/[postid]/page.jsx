"use client";

import { use } from "react";

const Page = (props) => {
  let user = use(props.params);
  console.log(user);

  return (
    <div className="text-center mt-15 ">
      <h1 className="text-white text-4xl mb-2">
        Hello this is dyanamic route routing for post id
      </h1>
      <h2 className="text-white text-4xl">
        Username = {user.username} , PostId = {user.postid}
      </h2>
    </div>
  );
};

export default Page;
