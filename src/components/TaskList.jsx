import TaskItem from "./TaskItem";

function TaskList({tasks, toggleTask, deleteTask}) {

    const activeTasks = tasks.filter(task => !task.completed);
    const completedTasks = tasks.filter(task => task.completed);

    return (

        <div>

            <h2>Active Tasks</h2>
            {activeTasks.map((task, index) => (
                <TaskItem
                    key={index}
                    task={task}
                    index={index}
                    toggleTask={toggleTask}
                    deleteTask={deleteTask}
                />
            ))}

            <h2 style ={{marginTop: "25px"}}>Completed Tasks</h2>
            {completedTasks.map((task, index) => (
                <TaskItem
                    key={index}
                    task={task}
                    index={index}
                    toggleTask={toggleTask}
                    deleteTask={deleteTask}
                />
            ))}

        </div>
    );
}
export default TaskList;