import Link from "next/link";
const page = () => {
  return (
    <div className="text-white font-bold text-2xl text-center mt-20">
      Hello its me mr vinnet and this is the about page
      <br />
      <Link href="/">
        <br />
        <button className="bg-fuchsia-600 p-4 rounded-l-2xl hover:bg-fuchsia-800 ">
          Home!
        </button>
      </Link>
    </div>
  );
};

export default page;
