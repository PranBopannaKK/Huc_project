import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export default function EventCard({ title, date, id }: any) {
  return (
    <Card className="hover:shadow-lg transition">
      <CardContent className="p-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-gray-500">{date}</p>
        <Link href={`/events/${id}`} className="text-indigo-600 text-sm">
          View Details →
        </Link>
      </CardContent>
    </Card>
  );
}
