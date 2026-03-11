function StatsPanel({tasks}) {

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter (
        task => task.completed
    ).length;
    const activeTasks = tasks.filter (
        task => !task.completed
    ).length;

    return (
        <div className = "stats-panel">

            <div className ="stat-card">
                <h3>Total Tasks</h3>
                <p>{totalTasks}</p>
            </div>

            <div className = "stat-card">
                <h3>Completed</h3>
                <p>{completedTasks}</p>
            </div>

            <div className = "stat-card">
                <h3>Active</h3>
                <p>{activeTasks}</p>
            </div>
        </div>
    );

}

export default StatsPanel;