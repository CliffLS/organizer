export interface Category {
  name: string;
}
interface CategoryProps {
  category: Category;
  onDelete: () => void;
}
export function Category({ category, onDelete }: CategoryProps) {
  return (
    <div className="category">
      {category.name}
      <button
        className="button"
        type="button"
        onClick={() => {
          onDelete();
        }}
      >
        Delete
      </button>
    </div>
  );
}
