import { useState } from 'react';
import type { Address } from '../../types/address';

export function Address() {
  const [address, setAddress] = useState<Address>({
    city: 'Kyiv',
    street: 'Khreshchatyk',
    house: 22,
    apartment: 7,
  });

  const updateApartment = () => {
    // Копіюємо поточний стан і змінюємо apartment
    setAddress({ ...address, apartment: 15 });
  };

  return (
    <div>
      <p>
        Deliver to: {address.street} {address.house}, apt {address.apartment},{' '}
        {address.city}
      </p>
      <button type="button" onClick={updateApartment}>
        Change apartment
      </button>
    </div>
  );
}
