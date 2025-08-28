'use client'

import { useEffect, useState } from "react";

type Task = {
    id: number;
    name: string;
    isCompleted: boolean;
};

const Todo = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [taskInput, setTaskInput] = useState("");

    useEffect(() => {
        const storedTasks = localStorage.getItem("tasks");
        if (storedTasks) {
            setTasks(JSON.parse(storedTasks));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const handleAddTask = (task: string) => {
        if (task === "") return;

        const newTask = {
            id: Date.now(),
            name: task.trim(),
            isCompleted: false
        };

        setTasks(prevTasks => [...prevTasks, newTask]);
        setTaskInput("");
    };

    const handleToggleCompleted = (id: number) => {
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task.id === id
                    ? { ...task, isCompleted: !task.isCompleted }
                    : task
            )
        );
    };

    const handleDeleteTask = (id: number) => {
        setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    };

    return (
        <div className="flex flex-col gap-4 border-2 border-gray-300 p-4 max-w-md mx-auto mt-10">
            <h1 className="font-semibold">Todo list</h1>
            <div className="flex gap-2">
                <input
                    className="flex-1 outline-none border-2 border-gray-300 px-2 py-1"
                    placeholder="Enter task"
                    type="text"
                    value={taskInput}
                    onChange={(e) => setTaskInput(e.target.value)}
                />
                <button
                    className="border-2 border-gray-300 px-2 py-1 hover:bg-gray-200"
                    onClick={() => handleAddTask(taskInput)}
                >
                    Add Task
                </button>
            </div>

            <div className="max-h-[50vh] overflow-scroll overflow-x-hidden">
                {tasks.map(task => (
                    <div
                        key={task.id}
                        className="flex items-center justify-between border-2 border-gray-300 p-2 my-1 hover:bg-gray-200"
                    >
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={task.isCompleted}
                                onChange={() => handleToggleCompleted(task.id)}
                            />
                            <p className={task.isCompleted ? "line-through text-gray-500" : ""}>
                                {task.name}
                            </p>
                        </div>
                        <button
                            className="text-red-500 hover:text-red-700"
                            onClick={() => handleDeleteTask(task.id)}
                        >
                            X
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Todo;
