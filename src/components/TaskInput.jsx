import {useState} from "react";

function TaskInput({addTask}) {

    const [text, setText] = useState("");
    const [priority, setPriority] = useState("medium");

    function handleAdd() {
        if (!text.trim()) return;
        addTask(text, priority);
        setText("");
        setPriority("medium");
    }

    return (
        <div className = "task-input">

            <input
                placeholder="Write a task..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") handleAdd();
                }}
            />

            <div className = "priority-buttons">

                <button
                    className={`priority high ${priority === "high" ? "selected" : ""}`}
                    onClick={() => setPriority("high")}
                >
                    🔴
                </button>

                <button
                    className={`priority medium ${priority === "medium" ? "selected" : ""}`}
                    onClick={() => setPriority("medium")}
                >
                    🟡
                </button>

                <button
                    className={`priority low ${priority === "low" ? "selected" : ""}`}
                    onClick={() => setPriority("low")}
                >
                    🟢
                </button>

            </div>

            <button onClick={handleAdd}>
                Add
            </button>

        </div>
    );
}

export default TaskInput;