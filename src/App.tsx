import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import type { AppDispatch, RootState } from "./store/store";
import { getTodos, addTodo, editTodo, deleteTodo, toggleStatus } from "./reducers/todo";
import type { Todo } from "./types/todo";

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { data, isLoading } = useSelector((state: RootState) => state.todos);

  const [addOpen, setAddOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [userId, setUserId] = useState("");
  const [files, setFiles] = useState<File[]>([]);

  const [editOpen, setEditOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");

  useEffect(() => {
    dispatch(getTodos());
  }, [dispatch]);

  function handleAdd() {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("userId", userId);
    files.forEach((file) => formData.append("images", file));

    dispatch(addTodo(formData));

    setAddOpen(false);
    setName("");
    setDescription("");
    setUserId("");
    setFiles([]);
  }

  return (
    <div className="p-6">
      <Button onClick={() => setAddOpen(true)}>Add Todo</Button>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Todo</DialogTitle>
          </DialogHeader>

          <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
          <Input type="number" placeholder="User ID" value={userId} onChange={(e) => setUserId(e.target.value)} />
          <Input
            type="file"
            multiple
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
          />

          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button onClick={handleAdd} disabled={!name || !description || !userId || files.length === 0}>
              Add
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Todo</DialogTitle>
          </DialogHeader>

          <Input placeholder="Name" value={editName} onChange={(e) => setEditName(e.target.value)} />
          <Input placeholder="Description" value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />

          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button>
            <Button
              disabled={!editName || !editDescription}
              onClick={() => {
                if (editingTodo) {
                  dispatch(editTodo({ ...editingTodo, name: editName, description: editDescription }));
                  setEditOpen(false);
                }
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {isLoading ? (
        <h2>Loading...</h2>
      ) : (
        <table className="mt-4 w-full border-collapse text-left">
          <thead>
            <tr className="border-b bg-gray-100">
              <th className="p-3">Done</th>
              <th className="p-3">Name</th>
              <th className="p-3">Description</th>
              <th className="p-3">Images</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((todo) => (
              <tr key={todo.id} className="border-b">
                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={todo.isCompleted}
                    onChange={() => dispatch(toggleStatus(todo.id))}
                  />
                </td>
                <td className="p-3">
                  {todo.name} {todo.isCompleted ? "✅" : "❌"}
                </td>
                <td className="p-3">{todo.description}</td>
                <td className="p-3">
                  <div className="flex gap-2">
                    {todo.images.map((img) => (
                      <img key={img.id} src={img.url} alt={todo.name} className="h-12 w-12 rounded object-cover" />
                    ))}
                  </div>
                </td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setEditingTodo(todo);
                        setEditName(todo.name);
                        setEditDescription(todo.description);
                        setEditOpen(true);
                      }}
                    >
                      Edit
                    </Button>
                    <Button variant="destructive" onClick={() => dispatch(deleteTodo(todo.id))}>
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;