import './App.css';
import { useState } from 'react';

import { ProductCard } from '../ProductCard/ProductCard.tsx';
import { Panel } from '../Panel/Panel.tsx';
import { BookItem } from '../BookItem/BookItem.tsx';
import { LoanSummary } from '../LoanSummary/LoanSummary.tsx';
import { OverdueNotice } from '../OverdueNotice/OverdueNotice.tsx';
import { Tag } from '../Tag/Tag.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { CloseButton } from '../Button/Button.tsx';
import { AddToCardButton } from '../Button/Button.tsx';
import { HandleClickButton } from '../Button/Button.tsx';
import { VolumeControl } from '../VolumeControl/VolumeControl.tsx';
import { CategoryFilter } from '../CategoryFilter/CategoryFilter';
import { ProductList } from '../ProductList/ProductList';
import { Address } from '../Address/Address.tsx';
import { Tickets } from '../Tickets/Tickets.tsx';
import type { FilterCategory, Product } from '../../types/product';

const products: Product[] = [
  { id: 'p1', name: 'Tacos With Lime', category: 'Tacos' },
  { id: 'p2', name: 'Fish Tacos', category: 'Tacos' },
  { id: 'p3', name: 'Chicken Tacos', category: 'Tacos' },
  { id: 'p4', name: 'Fries and Burger', category: 'Burgers' },
  { id: 'p5', name: 'Cheeseburger', category: 'Burgers' },
];

export function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>('All');

  const visibleProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((product) => product.category === selectedCategory);
  return (
    <>
      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelect={setSelectedCategory}
      />
      <Tickets />
      <Address />
      <>
        <ProductList products={visibleProducts} />
      </>
      <>
        <h1>Best selling</h1>
        <ProductCard
          name="Tacos With Lime"
          price={10.99}
          imgUrl="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?w=640"
          currency="USD"
        />

        <ProductCard
          name="Fries and Burger"
          price={14.29}
          imgUrl="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?w=640"
        />
        <h2>Our employees</h2>
        <Panel title="Anna Winker">
          <p>Email: anna@example.com</p>
          <p>Phone: +49 555 0134</p>
        </Panel>
        <Panel title="About our employees">
          <p>Anna Winker is our best sales associate.</p>
        </Panel>
      </>

      <>
        <h2>Books</h2>
        <BookItem title="The Silent Forest" copies={4} isBestseller />
        <BookItem title="City of Rain" copies={0} />
      </>

      <>
        <h2>Loan Calculator</h2>
        <LoanSummary name="Anna" bookCount={4} daysLeft={14} />
        <OverdueNotice overdueCount={2} />
        <LoanSummary name="John" bookCount={1} daysLeft={0} />
        <OverdueNotice overdueCount={0} />
      </>

      <>
        <Tag name="Music" isActive={true} />
        <Tag name="Sports" isActive={false} />
      </>
      <>
        <Icon />
      </>
      <>
        <CloseButton />
        <AddToCardButton />
        <HandleClickButton />
      </>
      <>
        <VolumeControl label="Music" />
        <VolumeControl label="Voice" />
      </>
    </>
  );
}
