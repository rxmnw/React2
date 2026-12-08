
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store/store";
import { addUser, deleteUser, editUser } from "./reducers/todo";

const App = () => {

    const dispatch = useDispatch<AppDispatch>();

    const data = useSelector((state: RootState) => state.todo);

    const [name, setName] = useState("");
    const [age, setAge] = useState<number>(0);
    const [editId, setEditId] = useState<number | null>(null);

     const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editId !== null) {
            dispatch(editUser({
                id: editId,
                name,
                age
            }));
            setEditId(null);
        } else {
            dispatch(addUser({
                id: Date.now(),
                name,
                age
            }));
        }

        setName("");
        setAge(0);
    };

     const handleEdit = (user: any) => {
        setEditId(user.id);
        setName(user.name);
        setAge(user.age);
    };

    return (
        <div className="p-10">

            <h1 className="text-3xl font-bold mb-5">
                 CRUD
            </h1>

            <form onSubmit={handleSubmit} className="flex gap-3 mb-8">

                <input
                    className="border p-2"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    className="border p-2"
                    type="number"
                    placeholder="Age"
                    value={age || ""}
                    onChange={(e) => setAge(Number(e.target.value))}
                />

                <button className="bg-blue-500 text-white px-5">
                    {editId !== null ? "Save" : "Add"}
                </button>

            </form>

            <div className="flex gap-5 flex-wrap">

                {data.map((el) => (
                    <div key={el.id} className="border p-5 rounded">

                        <h2>Name: {el.name}</h2>
                        <p>Age: {el.age}</p>

                        <div className="flex gap-3 mt-3">

                            <button
                                onClick={() => dispatch(deleteUser(el.id))}
                                className="bg-red-500 text-white px-3 py-1"
                            >
                                Delete
                            </button>

                            <button
                                onClick={() => handleEdit(el)}
                                className="bg-green-500 text-white px-3 py-1"
                            >
                                Edit
                            </button>

                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
};

export default App;