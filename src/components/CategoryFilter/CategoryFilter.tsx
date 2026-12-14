import type { FilterCategory } from '../../types/product';

type CategoryFilterProps = {
  selectedCategory: FilterCategory;
  onSelect: (category: FilterCategory) => void;
};
const categories: FilterCategory[] = ['All', 'Tacos', 'Burgers'];

export function CategoryFilter({
  selectedCategory,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div>
      <h3>Filter on Product: {selectedCategory}</h3>
      {categories.map((category) => (
        <button key={category} type="button" onClick={() => onSelect(category)}>
          {category}
        </button>
      ))}
    </div>
  );
}
