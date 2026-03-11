function TaskItem({task, index, toggleTask, deleteTask}) {

    const priorityIcon =
        task.priority === "high"
            ? "🔴"
            : task.priority === "medium"
            ? "🟡"
            : "🟢";
    
    return (
        
        <div className = {`task-item ${task.priority}`}>

            <span>
                {priorityIcon} {task.text}
            </span>

            <div>

                <button onClick={() => toggleTask(index)}>
                    {task.completed ? "Undo" : "✓"}
                </button>

                <button onClick={() => deleteTask(index)}>
                    Delete
                </button>
            </div>
        </div>
    );
}
export default TaskItem;