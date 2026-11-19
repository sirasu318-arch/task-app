import React from 'react'
import TaskItem from './TaskItem';

export default function TaskList({ tasks, onToggle,onEditing,onDeleteTask }) {
    return (
        <div>
            {tasks.map((task, index) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onEditing={onEditing}
                    onDeleteTask={onDeleteTask}
                    isFirst={index === 0}
                />
            ))}
        </div>
    );
}
