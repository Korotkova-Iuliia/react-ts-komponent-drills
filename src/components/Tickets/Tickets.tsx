import { useState } from 'react';
import type { Tickets } from '../../types/ticket';
import type { TicketType } from '../../types/ticket';

export function Tickets() {
  const [tickets, setTickets] = useState<Tickets>({
    adult: 0,
    child: 0,
    senior: 0,
  });

  const addTicket = (type: TicketType) => {
    // Копіюємо поточний стан і збільшуємо одну властивість
    setTickets({
      ...tickets,
      // Назву властивості беремо з type: "adult", "child" або "senior"
      [type]: tickets[type] + 1,
    });
  };

  return (
    <div>
      <button type="button" onClick={() => addTicket('adult')}>
        Adult: {tickets.adult}
      </button>
      <button type="button" onClick={() => addTicket('child')}>
        Child: {tickets.child}
      </button>
      <button type="button" onClick={() => addTicket('senior')}>
        Senior: {tickets.senior}
      </button>
    </div>
  );
}
