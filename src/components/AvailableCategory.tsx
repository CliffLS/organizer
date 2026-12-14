export interface Category {
  name: string;
}
interface AvailableCategoryProps {
  category: Category;
  onDelete: () => void;
}
export function AvailableCategory({
  category,
  onDelete,
}: AvailableCategoryProps) {
  return (
    <div className="availableCategory">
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
