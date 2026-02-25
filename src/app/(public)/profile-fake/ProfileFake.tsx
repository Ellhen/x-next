import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "ProfileFake",
};

export default function ProfileFake() {
    return (
        <div className=" flex flex-col gap-5 items-center justify-center ">
            <h1>Profile Page</h1>

            <Link className="text-sm text-blue-200" href="/">← Go to Home</Link>
        </div>
    );
}
