"use client";

import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  return (
    <div>
      <h1>My Profile</h1>

      <Button
        onClick={() => alert("Edit profile clicked (demo)")}
      >
        Edit Profile
      </Button>
    </div>
  );
}
