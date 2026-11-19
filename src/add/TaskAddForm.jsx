import React from 'react'
import { useState } from 'react';
import Title from './Title';
import TaskText from './TaskText';
import DateInput from './DateInput';
import Priority from './Priority';
import TaskHeader from './TaskHeader';
import SaveButton from './SaveButton';

export default function TaskAddForm({ onClose,onAddTask,editingTask,updateTask }) {
    const [title, setTitle] = useState(editingTask.title);
    const [description, setDescription] = useState(editingTask.description);
    const [dueDate, setDueDate] = useState(editingTask.dueDate);
    const [priority, setPriority] = useState(editingTask.priority);
    const isEdit = Boolean(editingTask.id);

    function handleSave() {
        const trimmedTitle = title.trim();

        if (trimmedTitle === "") {
            alert("タイトルを入力してください");
            return;
        }
        if (trimmedTitle.length > 30) {
            alert("タイトルは３０文字以内で入力してください");
            return;
        }
        if (description.length > 100) {
            alert("詳細は100文字以内で入力してください");
            return;
        }
        if (isEdit) {
            updateTask({ ...editingTask, title, description, dueDate, priority });
        } else {
            onAddTask({ title, description, dueDate, priority });
        }
        onClose();
    }

    return (
        <div>
            <TaskHeader onClose={onClose} title={isEdit ? "タスク編集" : "タスクを追加"} />
            <Title title={title} setTitle={setTitle}  />
            <TaskText description={description} setDescription={setDescription} />
            <DateInput dueDate={dueDate} setDueDate={setDueDate}/>
            <Priority priority={priority} setPriority={setPriority}/>
            <SaveButton onSave={handleSave} label={isEdit ? "変更を保存" : "タスクを追加"} />
        </div>
    );
}
