import Link from "next/link";

const NotFound = () => {
    return (
        <div className="h-[80vh] flex justify-center items-center flex-col">
            <h2 className="font-bold text-5xl text-secondary">This page is not found.</h2>
            <Link href={"/"}>
                <button className="btn mt-5 font-semibold text-2xl py-6 px-4">Back to Home</button>
            </Link>
        </div>
    );
};

export default NotFound;