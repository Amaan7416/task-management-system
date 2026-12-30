import React,{ useEffect, useState } from "react";
import { X, CalendarDays } from "lucide-react";

const blank = { title: "", description: "", priority: "Medium", dueDate: "" };
export default function TaskModal({ task, onClose, onSave }) {
  const [form, setForm] = useState(blank);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    setForm(task ? { title: task.title, description: task.description || "", priority: task.priority, dueDate: task.dueDate ? task.dueDate.slice(0,10) : "" } : blank);
  }, [task]);
  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    try { await onSave({ ...form, dueDate: form.dueDate || null }); onClose(); }
    finally { setSaving(false); }
  };
  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <form className="task-modal" onSubmit={submit}>
      <div className="modal-heading"><div><span className="eyebrow">TASK DETAILS</span><h2>{task ? "Edit task" : "Create a task"}</h2></div><button type="button" className="icon-btn" onClick={onClose}><X size={19}/></button></div>
      <label>Task title<input autoFocus maxLength="120" placeholder="What needs to get done?" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label>
      <label>Description<textarea rows="3" maxLength="1000" placeholder="Add a few details..." value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label>
      <div className="form-row">
        <label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></label>
        <label>Due date<div className="date-wrap"><CalendarDays size={16}/><input type="date" value={form.dueDate} onChange={e=>setForm({...form,dueDate:e.target.value})}/></div></label>
      </div>
      <div className="modal-actions"><button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button><button className="btn btn-primary" disabled={saving}>{saving ? "Saving..." : task ? "Save changes" : "Create task"}</button></div>
    </form>
  </div>;
}
