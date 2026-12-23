import { Card } from "@heroui/react";
import type { MenuItem } from "@/data/menu";

export default function MenuCard({ item }: { item: MenuItem }) {
  return (
    <Card className="h-full">
      <div aria-hidden="true" className="flex h-32 items-center justify-center rounded-2xl bg-coffee/5 text-6xl">
        {item.emoji}
      </div>
      <Card.Header>
        <Card.Title>{item.name}</Card.Title>
        <Card.Description>{item.category}</Card.Description>
      </Card.Header>
      <Card.Footer>
        <span className="font-semibold text-accent">৳{item.price}</span>
      </Card.Footer>
    </Card>
  );
}