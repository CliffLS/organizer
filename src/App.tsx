import { useState } from "react";
import "./App.css";
import { Task } from "./Task";
import { Dialog } from "./Dialog";

function App() {
  //useState(Ein Element = Startwert) gibt ein Array zurück mit 2 Elementen: count, setCount
  //2. variable mit set anfangen -> verändert den State

  const [dialogIsOpen, setDialogOpen] = useState(false);
  const [modifyingMode, setModifyingMode] = useState(false);
  const [myTasks, setMyTasks] = useState<Task[]>([]);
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
            onClick={() => setDialogOpen(true)}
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
            onClick={() => setDialogOpen(true)}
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
      <div className="toDo">
        {myTasks.map((task) => (
          <Task
            task={task}
            modifying={modifyingMode}
            onUpdate={(updatedTask) => {
              setMyTasks(myTasks.map((t) => (t === task ? updatedTask : t)));
            }}
            onDelete={() =>
              setMyTasks(myTasks.filter((checkTask) => checkTask !== task))
            }
          />
        ))}
      </div>
      <Dialog
        open={dialogIsOpen}
        categoryMode={categoryMode}
        onCancel={() => {
          setDialogOpen(false);
        }}
        onSave={(newTask) => {
          setMyTasks((tasks) => [...tasks, newTask]);
          setDialogOpen(false);
        }}
      ></Dialog>
    </>
  );
}

export default App;
