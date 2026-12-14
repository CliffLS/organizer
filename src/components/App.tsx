import { useState } from "react";
import "./App.css";
import { TaskDialog } from "./TaskDialog";
import { CategoryDialog } from "./CategoryDialog";
import { AvailableCategory, type Category } from "./AvailableCategory";
import { Task } from "./Task";

function App() {
  //useState(Ein Element = Startwert) gibt ein Array zurück mit 2 Elementen: count, setCount
  //2. variable mit set anfangen -> verändert den State

  const [taskDialogIsOpen, setTaskDialogOpen] = useState(false);
  const [categoryDialogIsOpen, setCategoryDialogOpen] = useState(false);
  const [modifyingMode, setModifyingMode] = useState(false);
  const [myTasks, setMyTasks] = useState<Task[]>([]);
  const [availableCategories, setAvailableCategories] = useState<Category[]>(
    [],
  );
  const [categoryMode, setCategoryMode] = useState(false);
  return (
    <>
      {/*<button id="button" onClick={() => setCount(count + 1)}>
        Count to {count}
      </button>
      onClick = Eventhandler -> Funktion mit Event als param*/}
      <h1>Welcome to my new Sweepy!</h1>
      <p>
        If you are new here, click the button below to get started! Have fun!
      </p>
      {/*Ternärer Operator: Bedingung? Ergebnis bei true : Ergebnis bei false */}
      {modifyingMode && categoryMode && (
        <>
          <button
            type="button"
            className="button"
            onClick={() => setCategoryDialogOpen(true)}
          >
            Add new Category
          </button>
          <button
            type="button"
            className="button"
            onClick={() => setCategoryMode(false)}
          >
            Apply Changes
          </button>
        </>
      )}
      {modifyingMode && !categoryMode && (
        <>
          <button
            type="button"
            className="button"
            onClick={() => setModifyingMode(false)}
          >
            Apply changes
          </button>
          <button
            type="button"
            className="button"
            onClick={() => setTaskDialogOpen(true)}
          >
            Add a new task
          </button>
          <button
            type="button"
            className="button"
            onClick={() => setCategoryMode(true)}
          >
            Manage Categories
          </button>
          <br />
        </>
      )}
      {!modifyingMode && (
        <>
          <button
            type="button"
            className="button"
            onClick={() => setModifyingMode(true)}
          >
            Modify
          </button>
          <br />
        </>
      )}
      {!categoryMode && (
        <div className="toDo">
          {myTasks.map((task, i) => (
            <Task
              key={i}
              task={task}
              modifying={modifyingMode}
              onUpdate={(updatedTask) => {
                setMyTasks(myTasks.map((t) => (t === task ? updatedTask : t)));
              }}
              onDelete={() =>
                setMyTasks(myTasks.filter((checkTask) => checkTask !== task))
              }
              availableCategories={availableCategories}
            />
          ))}
        </div>
      )}

      {categoryMode && (
        <div className="toDo">
          {availableCategories.map((category) => (
            <AvailableCategory
              key={category.name}
              category={category}
              onDelete={() =>
                setAvailableCategories(
                  availableCategories.filter(
                    (checkCategory) => checkCategory !== category,
                  ),
                )
              }
            />
          ))}
        </div>
      )}
      <TaskDialog
        open={taskDialogIsOpen}
        onCancel={() => {
          setTaskDialogOpen(false);
        }}
        onSave={(newTask) => {
          setMyTasks((tasks) => [...tasks, newTask]);
          setTaskDialogOpen(false);
        }}
        availableCategories={availableCategories}
      />
      <CategoryDialog
        open={categoryDialogIsOpen}
        availableCategories={availableCategories}
        onCancel={() => {
          setCategoryDialogOpen(false);
        }}
        onSave={(newCategory) => {
          setAvailableCategories((categories) => [...categories, newCategory]);
          setCategoryDialogOpen(false);
        }}
      />
    </>
  );
}

export default App;
