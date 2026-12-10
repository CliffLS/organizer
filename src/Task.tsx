import { useState } from "react";
import { Dialog } from "./Dialog";
import { calculateDate } from "./dates";
import { DueDate } from "./DueDate";
import type { Category } from "./Category";

export interface Task {
  name: string;
  interval?: number;
  subtasks: Task[];
  dueDate?: Date;
  difficulty?: number;
}
interface TaskProps {
  task: Task;
  isSubtask?: boolean;
  modifying?: boolean;
  difficulty?: number;
  dueDate?: Date;
  category?: Category;
  onDelete: () => void;
  onUpdate: (task: Task) => void;
}
//Properties klein Typen groß

export function Task({
  task,
  onDelete,
  isSubtask,
  modifying,
  difficulty,
  onUpdate,
}: TaskProps) {
  const [dialogIsOpen, setDialogOpen] = useState(false);
  return (
    <>
      <div className={isSubtask ? "subtask" : "task"}>
        <p className="taskTitle">{task.name}</p>
        {task.dueDate !== undefined && <DueDate date={task.dueDate} />}
        <br />
        {task.difficulty !== undefined && <>for {task.difficulty} spoons</>}
        <br />

        {task.subtasks.map((subtask) => (
          <Task
            task={subtask}
            difficulty={difficulty}
            modifying={modifying}
            onUpdate={() => {}}
            onDelete={() => {
              onUpdate({
                ...task,
                subtasks: task.subtasks.filter(
                  (checkTask) => checkTask !== subtask,
                ),
              });
            }}
            isSubtask
          />
        ))}
        {!isSubtask && modifying && (
          <>
            <button
              className="button"
              type="button"
              onClick={() => {
                setDialogOpen(true);
              }}
            >
              Add Subtask
            </button>
            <button
              className="button"
              type="button"
              onClick={() => {
                onDelete();
              }}
            >
              Delete
            </button>
          </>
        )}
        {!modifying && (
          <button
            className={isSubtask ? "smallButton" : "button"}
            type="button"
            onClick={() => {
              if (task.interval === undefined) {
                onDelete();
              } else {
                onUpdate({ ...task, dueDate: calculateDate(task.interval) });
              }
            }}
          >
            Done!
          </button>
        )}
      </div>
      <Dialog
        open={dialogIsOpen}
        categoryMode={false}
        onCancel={() => {
          setDialogOpen(false);
        }}
        onSave={(newTask) => {
          onUpdate({ ...task, subtasks: [...task.subtasks, newTask] });
          setDialogOpen(false);
        }}
      ></Dialog>
    </>
  );
}
