import Link from "next/link";

export function Explore() {
    return (
        <div className=" flex flex-col gap-5 items-center justify-center ">
            <h1>Explore</h1>
            <Link className="text-sm text-blue-200" href="/">
                ← Go to Home
            </Link>
        </div>
    );
}
