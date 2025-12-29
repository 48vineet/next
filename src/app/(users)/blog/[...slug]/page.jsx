const page = async (props) => {
  const { slug } = await props.params;
  console.log(slug);

  return <div>Blog page</div>;
};

export default page;
