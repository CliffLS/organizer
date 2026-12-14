import type { Category } from "./AvailableCategory";

interface CategorySelectProps {
  availableCategories: Category[];
  selectedCategories: Category[];
  setSelectedCategories: (newCategories: Category[]) => void;
}

export function CategorySelect({
  availableCategories,
  selectedCategories,
  setSelectedCategories,
}: CategorySelectProps) {
  return (
    <>
      {availableCategories.map((cat) => (
        <label key={cat.name}>
          <input
            type="checkbox"
            checked={selectedCategories.map((c) => c.name).includes(cat.name)}
            onChange={(e) => {
              const checked = e.currentTarget.checked;
              if (checked) {
                setSelectedCategories([...selectedCategories, cat]);
              } else {
                setSelectedCategories(
                  selectedCategories.filter((c) => c.name !== cat.name),
                );
              }
            }}
          />
          {cat.name}
        </label>
      ))}
    </>
  );
}
