import EventCard from "@/components/ui/eventcard";

const events = [
  { id: 1, title: "Tech Fest 2026", date: "12 March 2026" },
  { id: 2, title: "Cultural Night", date: "20 March 2026" },
];

export default function EventsPage() {
  return (
    <div className="grid gap-4">
      {events.map(event => (
        <EventCard key={event.id} {...event} />
      ))}
    </div>
  );
}
