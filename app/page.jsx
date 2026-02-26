"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to booking page
    router.push("/booking");
  }, [router]);

  return (
    <div>
      <p>Redirecting...</p>
    </div>
  );
}
