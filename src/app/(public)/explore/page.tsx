import type { Metadata } from "next";
import { Explore } from "./Explore";

export const metadata: Metadata = {
    title: "Explore",
};

export default function ExplorePage() {
    return (
        <div>
            <Explore />
        </div>
    );
}
