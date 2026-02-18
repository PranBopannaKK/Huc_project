"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function CreateEvent() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Event created successfully (demo)");
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input placeholder="Event Name" />
      <Input type="date" />
      <Textarea placeholder="Description" />

      <Button type="submit">
        Create Event
      </Button>
    </form>
  );
}
