import { useState } from "react";
import type { Task } from "./Task";
import { calculateDate } from "./dates";

interface DialogProps {
  open: boolean;
  categoryMode: boolean;
  onSave: (task: Task) => void;
  onCancel: () => void;
}

export function Dialog({ open, categoryMode, onSave, onCancel }: DialogProps) {
  const [nameDraft, setNameDraft] = useState("");
  const [intervalDraft, setIntervalDraft] = useState("");
  const [recurring, setRecurring] = useState(true);
  const [difficultyDraft, setDifficultyDraft] = useState("5");
  return (
    <>
      {!categoryMode && (
        <dialog className="dialog" open={open}>
          <p>What needs to be done?</p>
          <input
            className="text-input"
            type="text"
            placeholder="Name of your task"
            value={nameDraft}
            onInput={(e) => setNameDraft(e.currentTarget.value)}
          />
          <div className="inputRow">
            <input
              type="checkbox"
              checked={recurring}
              onChange={(e) => {
                setRecurring(e.currentTarget.checked);
              }}
            />
            It is a recurring task
          </div>
          {recurring ? (
            <p>How often do you need to do it?</p>
          ) : (
            <p>When is it due?</p>
          )}
          <p>How much time and energy does it take?</p>
          <input
            type="range"
            min="1"
            max="10"
            onChange={(e) => setDifficultyDraft(e.currentTarget.value)}
          />

          <input
            className="text-input"
            type="number"
            placeholder="Interval in days"
            value={intervalDraft}
            onInput={(e) => setIntervalDraft(e.currentTarget.value)}
          />

          <div className="inputRow">
            <button
              type="button"
              className="button"
              onClick={() => {
                const interval =
                  intervalDraft === "" || Number.isNaN(intervalDraft)
                    ? undefined
                    : Number(intervalDraft);
                const newTask: Task = {
                  name: nameDraft,
                  interval: recurring ? interval : undefined,
                  subtasks: [],
                  difficulty: Number(difficultyDraft),
                  dueDate:
                    interval === undefined
                      ? undefined
                      : calculateDate(interval),
                };
                onSave(newTask);
                setNameDraft("");
                setIntervalDraft("");
                setDifficultyDraft("5");
              }}
            >
              Save
            </button>
            <button
              type="button"
              className="button"
              onClick={() => {
                onCancel();
                setNameDraft("");
                setIntervalDraft("");
                setDifficultyDraft("5");
              }}
            >
              Cancel
            </button>
          </div>
        </dialog>
      )}
      {categoryMode && (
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
              setNameDraft("");
              onCancel();
            }}
          >
            Cancel
          </button>
        </dialog>
      )}
    </>
  );
}
