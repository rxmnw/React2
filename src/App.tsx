import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
 import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import type { AppDispatch, RootState } from "./store/store";
import { addUser, deleteUser, editUser, getUsers, setSearch } from "./reducers/todo";

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { data, isLoading, isDeleting, searchInp } = useSelector((state: RootState) => state.users);


  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);

  const [addOpen, setAddOpen] = useState(false);
  const [addName, setAddName] = useState("");
  const [addAge, setAddAge] = useState(0);

  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  const filteredUsers = data.filter((user) => user.name.toLowerCase().includes(searchInp.trim().toLowerCase()));

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-3xl font-bold">Users</h1>

        <Button onClick={() => { setAddName(""); setAddAge(0); setAddOpen(true); }} className="mb-3 bg-blue-600 text-white hover:bg-blue-700">Add User</Button>

        <Input placeholder="Search users..." value={searchInp} onChange={(e) => dispatch(setSearch(e.target.value))} className="mb-6 bg-white" />

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit User</DialogTitle>
            </DialogHeader>
        
            <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        
            <Input type="number" placeholder="Age" value={age} onChange={(e) => setAge(Number(e.target.value))} />
        
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
        
              <Button onClick={() => {
                if (editId !== null) {
                  dispatch(editUser({ id: editId, name: name, age: age }));
                  setOpen(false);
                }
              }}>
                Save
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Add User</DialogTitle>
            </DialogHeader>
        
            <div className="my-4 space-y-3">
              <Input placeholder="Name" value={addName} onChange={(e) => setAddName(e.target.value)} />
              <Input type="number" placeholder="Age" value={addAge} onChange={(e) => setAddAge(Number(e.target.value))} />
            </div>
        
            <DialogFooter>
              <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
              <Button onClick={() => { dispatch(addUser({ name: addName, age: addAge })); setAddOpen(false); setAddName(""); setAddAge(0); }}>Add</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>


        {isLoading ? (
          <h2 className="text-center text-xl">Loading...</h2>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {filteredUsers.map((user) => (
              <div key={user.id} className="rounded-xl border bg-white p-5 shadow-sm">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-600">
                  {user.name.charAt(0).toUpperCase()}
                </div>

                <h2 className="text-lg font-semibold">{user.name}</h2>
                <p className="mt-1 text-gray-500">Age: {user.age}</p>

                <div className="mt-4 flex gap-2">
                  <Button onClick={() => { setEditId(user.id); setName(user.name); setAge(user.age); setOpen(true); }} disabled={isDeleting} variant="outline">Edit</Button>
                  <Button onClick={() => dispatch(deleteUser(user.id))} disabled={isDeleting} variant="destructive" className="flex-1">
                    {isDeleting ? "Deleting..." : "Delete"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
        {!isLoading && filteredUsers.length === 0 && <p className="mt-6 text-center text-gray-500">Users not found</p>}
      </div>
    </div>
  )
}

export default App