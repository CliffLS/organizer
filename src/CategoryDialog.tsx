import { useState } from "react";
import type { Category } from "./Category";

interface DialogProps {
  open: boolean;
  onSave: (category: Category) => void;
  onCancel: () => void;
}

export function CategoryDialog({ open, onSave, onCancel }: DialogProps) {
  const [nameDraft, setNameDraft] = useState("");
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
        onClick={() => {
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
