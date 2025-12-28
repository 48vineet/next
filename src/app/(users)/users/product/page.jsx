import Productlist from "./Productlist";

const page = async (props) => {
  let data = await props.searchParams;
  console.log("Server:", data);

  return (
    <div>
      <h1>Server</h1>
      <Productlist></Productlist>
    </div>
  );
};

export default page;
