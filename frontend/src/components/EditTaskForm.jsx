import { useState } from "react";

function EditTaskForm({ task, onSave, onCancel }){
    const [title,setTitle]=useState(task.title);
    const [description,setDescription]=useState(task.description || "")
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [dueDate, setDueDate] = useState(task.dueDate ? task.dueDate.slice(0, 10) : "");

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!title.trim()) {
            setError("Task title is required.");
            return;
        }

        setSaving(true);
        setError("");

        try {
            await onSave(task._id, {
                title: title.trim(),
                description: description.trim(),
                dueDate: dueDate || null
            });
        } catch (error) {
            setError(error.message);
            throw error;
        } finally {
            setSaving(false);
        }
    };
    

    return(
        <div className="modal-overlay" onClick={onCancel}>
        <div
            className="edit-modal"
            onClick={(event) => event.stopPropagation()}
        >
            <div className="edit-modal-header">
                <h2>Edit Task</h2>
                <button type="button" onClick={onCancel}>
                    &times;
                </button>
            </div>

            <form onSubmit={handleSubmit}>
                <label htmlFor="edit-title">Task Title</label>
                <input
                    id="edit-title"
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    required
                />

                <label htmlFor="edit-description">Description</label>
                <textarea
                    id="edit-description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                />
                <label htmlFor="edit-dueDate">Due Date</label>
                <input
                    id="edit-dueDate"
                    type="date"
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                />

                <div className="edit-modal-actions">
                    <button type="button" onClick={onCancel}>
                        Cancel
                    </button>

                    <button type="submit" disabled={saving}>
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                    {error && <p className="error-message">{error}</p>}
                </div>
            </form>
        </div>
    </div>
    )

}

export default EditTaskForm;