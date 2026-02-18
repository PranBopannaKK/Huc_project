"use client";

import { Button } from "@/components/ui/button";

export default function EventDetails() {
  return (
    <div>
      <h1>Tech Fest 2026</h1>

      <Button
        onClick={() => alert("Registered successfully (demo)")}
      >
        Register
      </Button>
    </div>
  );
}
