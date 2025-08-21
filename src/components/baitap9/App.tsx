import React, { Component } from "react";
import type { ChangeEvent } from "react";

interface Task {
    id: number;
    name: string;
    completed: boolean;
}

interface AppState {
    tasks: Task[];
    newTask: string;
    showModal: boolean;
    editTask: Task | null;
    editName: string;
}

class TodoApp extends Component<{}, AppState> {
    constructor(props: {}) {
        super(props);
        this.state = {
            tasks: [
                { id: 1, name: "Code", completed: false },
                { id: 2, name: "Quét nhà", completed: false },
                { id: 3, name: "Giặt quần áo", completed: false },
            ],
            newTask: "",
            showModal: false,
            editTask: null,
            editName: "",
        };
    }

    handleChangeNewTask = (e: ChangeEvent<HTMLInputElement>) => {
        this.setState({ newTask: e.target.value });
    };

    handleAddTask = () => {
        const { newTask, tasks } = this.state;
        const name = newTask.trim();
        if (!name) return alert("Tên công việc không được để trống");

        if (tasks.some((t) => t.name.toLowerCase() === name.toLowerCase())) {
            return alert("Công việc đã tồn tại");
        }

        const newItem: Task = { id: Date.now(), name, completed: false };
        this.setState({ tasks: [...tasks, newItem], newTask: "" });
    };

    handleDeleteTask = (id: number) => {
        const { tasks } = this.state;
        const task = tasks.find((t) => t.id === id);
        if (!task) return;

        if (window.confirm(`Bạn có chắc muốn xóa "${task.name}"?`)) {
            this.setState({ tasks: tasks.filter((t) => t.id !== id) });
        }
    };

    handleToggleTask = (id: number) => {
        this.setState({
            tasks: this.state.tasks.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t
            ),
        });
    };

    handleOpenModal = (task: Task) => {
        this.setState({ showModal: true, editTask: task, editName: task.name });
    };

    handleCloseModal = () => {
        this.setState({ showModal: false, editTask: null, editName: "" });
    };

    handleChangeEditName = (e: ChangeEvent<HTMLInputElement>) => {
        this.setState({ editName: e.target.value });
    };

    handleUpdateTask = () => {
        const { editTask, editName, tasks } = this.state;
        const name = editName.trim();
        if (!editTask || !name) return;

        if (
            tasks.some(
                (t) => t.id !== editTask.id && t.name.toLowerCase() === name.toLowerCase()
            )
        ) {
            return alert("Công việc đã tồn tại");
        }

        this.setState({
            tasks: tasks.map((t) =>
                t.id === editTask.id ? { ...t, name } : t
            ),
            showModal: false,
            editTask: null,
            editName: "",
        });
    };

    render() {
        const { tasks, newTask, showModal, editName } = this.state;
        const completedCount = tasks.filter((t) => t.completed).length;

        return (
            <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
                <h2>Danh sách công việc</h2>

                <div style={{ display: "flex", marginBottom: "20px" }}>
                    <input
                        type="text"
                        value={newTask}
                        onChange={this.handleChangeNewTask}
                        placeholder="Nhập công việc..."
                        style={{ flex: 1, padding: "8px" }}
                    />
                    <button onClick={this.handleAddTask} style={{ marginLeft: "10px" }}>
                        Thêm
                    </button>
                </div>

                <ul style={{ listStyle: "none", padding: 0 }}>
                    {tasks.map((task) => (
                        <li
                            key={task.id}
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                border: "1px solid #ddd",
                                padding: "8px",
                                marginBottom: "8px",
                            }}
                        >
                            <div>
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => this.handleToggleTask(task.id)}
                                />
                                <span
                                    style={{
                                        marginLeft: "8px",
                                        textDecoration: task.completed ? "line-through" : "none",
                                    }}
                                >
                                    {task.name}
                                </span>
                            </div>
                            <div>
                                <button onClick={() => this.handleOpenModal(task)}></button>
                                <button
                                    onClick={() => this.handleDeleteTask(task.id)}
                                    style={{ marginLeft: "6px" }}
                                >
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>

                <p>
                    Công việc hoàn thành: {completedCount}/{tasks.length}
                </p>
                {tasks.length > 0 && completedCount === tasks.length && (
                    <p style={{ color: "green", fontWeight: "bold" }}>
                        Hoàn thành tất cả công việc!
                    </p>
                )}

                {showModal && (
                    <div
                        style={{
                            position: "fixed",
                            inset: 0,
                            backgroundColor: "rgba(0,0,0,0.4)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <div
                            style={{
                                background: "white",
                                padding: "20px",
                                borderRadius: "8px",
                                width: "300px",
                            }}
                        >
                            <h3>Cập nhật công việc</h3>
                            <input
                                type="text"
                                value={editName}
                                onChange={this.handleChangeEditName}
                                style={{ width: "100%", padding: "8px" }}
                            />
                            <div style={{ marginTop: "15px", textAlign: "right" }}>
                                <button onClick={this.handleCloseModal}>Hủy</button>
                                <button
                                    onClick={this.handleUpdateTask}
                                    style={{ marginLeft: "10px" }}
                                >
                                    Đồng ý
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    }
}

export default TodoApp;
