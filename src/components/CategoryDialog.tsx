import { useState } from "react";
import type { Category } from "./AvailableCategory";

interface DialogProps {
  open: boolean;
  onSave: (category: Category) => void;
  onCancel: () => void;
  availableCategories: Category[];
}

export function CategoryDialog({
  open,
  onSave,
  onCancel,
  availableCategories,
}: DialogProps) {
  const [nameDraft, setNameDraft] = useState("");
  const isValid =
    nameDraft !== "" &&
    !availableCategories.map((c) => c.name).includes(nameDraft);
  return (
    <dialog className="dialog" open={open}>
      <input
        className="text-input"
        type="text"
        placeholder="Name of your category"
        value={nameDraft}
        onInput={(e) => setNameDraft(e.currentTarget.value)}
      />
      <button
        type="button"
        className="button"
        disabled={!isValid}
        title={isValid ? undefined : "Enter a unique name to save"}
        onClick={() => {
          if (!isValid) {
            return;
          }
          onSave({ name: nameDraft });
          setNameDraft("");
        }}
      >
        Save
      </button>
      <button
        type="button"
        className="button"
        onClick={() => {
          setNameDraft("");
          onCancel();
        }}
      >
        Cancel
      </button>
    </dialog>
  );
}
