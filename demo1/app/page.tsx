"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="text-center">
      <Button onClick={() => router.push("/events")}>
        Explore Events
      </Button>
    </div>
  );
}
