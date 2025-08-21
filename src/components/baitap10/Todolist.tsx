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

class B10 extends Component<{}, AppState> {
    constructor(props: {}) {
        super(props);
        this.state = {
            tasks: [
                { id: 1, name: "Code", completed: false },
                { id: 2, name: "Quét nhà", completed: false },
                { id: 3, name: "Giặt quần áo", completed: false },
                { id: 4, name: "Lau nhà", completed: false },
            ],
            newTask: "",
            showModal: false,
            editTask: null,
            editName: ""
        };
    }

    handleAddTask = () => {
        const { newTask, tasks } = this.state;
        const trimmedName = newTask.trim();
        if (!trimmedName) return alert("Tên công việc không được để trống");

        if (tasks.some((t) => t.name.toLowerCase() === trimmedName.toLowerCase())) {
            return alert("Công việc này đã tồn tại");
        }

        const newItem: Task = {
            id: Date.now(),
            name: trimmedName,
            completed: false
        };

        this.setState({
            tasks: [...tasks, newItem],
            newTask: ""
        });
    };

    handleDeleteTask = (id: number) => {
        const { tasks } = this.state;
        const task = tasks.find((t) => t.id === id);
        if (!task) return;

        if (window.confirm(`Bạn có chắc muốn xóa công việc "${task.name}"?`)) {
            this.setState({
                tasks: tasks.filter((t) => t.id !== id)
            });
        }
    };

    handleToggleTask = (id: number) => {
        this.setState({
            tasks: this.state.tasks.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t
            )
        });
    };

    handleOpenModal = (task: Task) => {
        this.setState({
            showModal: true,
            editTask: task,
            editName: task.name
        });
    };

    handleCloseModal = () => {
        this.setState({ showModal: false, editTask: null, editName: "" });
    };

    handleUpdateTask = () => {
        const { editTask, editName, tasks } = this.state;
        const trimmedName = editName.trim();
        if (!editTask || !trimmedName) return;

        if (
            tasks.some(
                (t) => t.id !== editTask.id && t.name.toLowerCase() === trimmedName.toLowerCase()
            )
        ) {
            return alert("Công việc này đã tồn tại");
        }

        this.setState({
            tasks: tasks.map((t) =>
                t.id === editTask.id ? { ...t, name: trimmedName } : t
            ),
            showModal: false,
            editTask: null,
            editName: ""
        });
    };

    handleChangeNewTask = (e: ChangeEvent<HTMLInputElement>) => {
        this.setState({ newTask: e.target.value });
    };

    handleChangeEditName = (e: ChangeEvent<HTMLInputElement>) => {
        this.setState({ editName: e.target.value });
    };

    render() {
        const { tasks, newTask, showModal, editName } = this.state;
        const completedCount = tasks.filter((t) => t.completed).length;

        return (
            <div style={{ padding: "30px", maxWidth: "600px", margin: "auto", fontFamily: "Arial, sans-serif" }}>
                <h2 style={{ textAlign: "center" }}>Danh sách công việc</h2>

                <div style={{ display: "flex", marginBottom: "20px" }}>
                    <input
                        style={{ flex: 1, padding: "8px", fontSize: "16px", borderRadius: "4px", border: "1px solid #ccc" }}
                        type="text"
                        placeholder="Nhập tên công việc..."
                        value={newTask}
                        onChange={this.handleChangeNewTask}
                    />
                    <button
                        style={{
                            marginLeft: "10px",
                            padding: "8px 16px",
                            fontSize: "16px",
                            borderRadius: "4px",
                            backgroundColor: "#4CAF50",
                            color: "white",
                            border: "none",
                            cursor: "pointer"
                        }}
                        onClick={this.handleAddTask}
                    >
                        Thêm
                    </button>
                </div>

                <ul style={{ listStyle: "none", padding: 0 }}>
                    {tasks.map((task) => (
                        <li
                            key={task.id}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                marginBottom: "12px",
                                padding: "8px",
                                border: "1px solid #ddd",
                                borderRadius: "4px",
                                justifyContent: "space-between"
                            }}
                        >
                            <div style={{ display: "flex", alignItems: "center" }}>
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => this.handleToggleTask(task.id)}
                                />
                                <span
                                    style={{
                                        textDecoration: task.completed ? "line-through" : "none",
                                        marginLeft: "10px",
                                        fontSize: "16px"
                                    }}
                                >
                                    {task.name}
                                </span>
                            </div>
                            <div>
                                <button
                                    style={{
                                        marginRight: "6px",
                                        cursor: "pointer",
                                        backgroundColor: "#2196F3",
                                        color: "white",
                                        border: "none",
                                        padding: "4px 8px",
                                        borderRadius: "4px"
                                    }}
                                    onClick={() => this.handleOpenModal(task)}
                                >

                                </button>
                                <button
                                    style={{
                                        cursor: "pointer",
                                        backgroundColor: "#f44336",
                                        color: "white",
                                        border: "none",
                                        padding: "4px 8px",
                                        borderRadius: "4px"
                                    }}
                                    onClick={() => this.handleDeleteTask(task.id)}
                                >
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>

                <p style={{ marginTop: "20px", fontSize: "16px" }}>
                    Công việc đã hoàn thành: {completedCount}/{tasks.length}
                </p>
                {tasks.length > 0 && completedCount === tasks.length && (
                    <p style={{ color: "green", fontWeight: "bold", fontSize: "18px" }}>
                        Hoàn thành công việc 
                    </p>
                )}

                {showModal && (
                    <div
                        style={{
                            position: "fixed",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundColor: "rgba(0,0,0,0.4)",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center"
                        }}
                    >
                        <div
                            style={{
                                background: "white",
                                padding: "20px",
                                borderRadius: "8px",
                                width: "320px",
                                boxShadow: "0px 4px 8px rgba(0,0,0,0.2)"
                            }}
                        >
                            <h3 style={{ marginBottom: "10px" }}>Cập nhật công việc</h3>
                            <input
                                style={{ width: "100%", padding: "8px", fontSize: "16px", borderRadius: "4px", border: "1px solid #ccc" }}
                                type="text"
                                value={editName}
                                onChange={this.handleChangeEditName}
                            />
                            <div style={{ marginTop: "15px", textAlign: "right" }}>
                                <button
                                    style={{
                                        padding: "6px 12px",
                                        borderRadius: "4px",
                                        border: "none",
                                        cursor: "pointer"
                                    }}
                                    onClick={this.handleCloseModal}
                                >
                                    Hủy
                                </button>
                                <button
                                    style={{
                                        marginLeft: "10px",
                                        padding: "6px 12px",
                                        borderRadius: "4px",
                                        border: "none",
                                        cursor: "pointer",
                                        backgroundColor: "#4CAF50",
                                        color: "white"
                                    }}
                                    onClick={this.handleUpdateTask}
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

export default B10;