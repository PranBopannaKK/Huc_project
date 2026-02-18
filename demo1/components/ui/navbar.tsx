import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow">
      <h1 className="text-xl font-bold text-indigo-600">CampusEvents</h1>
      <div className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/events">Events</Link>
        <Link href="/create-event">Create</Link>
        <Link href="/profile">Profile</Link>
        <Button size="sm">Logout</Button>
      </div>
    </nav>
  );
}
