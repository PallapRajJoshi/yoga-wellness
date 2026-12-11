import type { RoomOption } from "@/types";
import { formatPrice } from "@/lib/format";

export function RoomPricing({ rooms }: { rooms: RoomOption[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {rooms.map((room) => (
        <li key={room.name} className="flex flex-col rounded-[var(--radius-card)] bg-white p-6">
          <h3 className="text-2xl">{room.name}</h3>
          <p className="mt-2 flex-1 text-base text-charcoal/85">{room.description}</p>
          <p className="mt-5">
            <span className="font-display text-4xl text-terracotta-deep">
              {formatPrice(room.pricePerPerson)}
            </span>{" "}
            <span className="text-base text-charcoal/75">per person</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
