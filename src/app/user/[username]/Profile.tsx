"use client";

import { useParams } from "next/navigation";

export function Profile() {
    const params = useParams<{ username: string }>();

    return <div className="flex items-center justify-center mt-10">Profile @{params.username}</div>;
}
