import React, { useEffect, useMemo, useState } from "react";
import { Plus, Search, ListTodo, Clock3, CheckCircle2, Circle, MoreHorizontal, Pencil, Trash2, LogOut, Layers3, CalendarDays, Sparkles, Filter } from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import TaskModal from "../components/TaskModal";

const filters=["All","Todo","In Progress","Completed"];
const dateLabel=(value)=>value?new Date(value).toLocaleDateString(undefined,{month:"short",day:"numeric"}):"No due date";
export default function Dashboard(){
  const {user,logout}=useAuth();
  const [tasks,setTasks]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState("");
  const [query,setQuery]=useState(""),[status,setStatus]=useState("All"),[priority,setPriority]=useState("All");
  const [modal,setModal]=useState(null),[menu,setMenu]=useState(null);
  const load=async()=>{setLoading(true);try{const {data}=await api.get("/tasks",{params:{q:query,status,priority}});setTasks(data.tasks);setError("");}catch(e){setError(e.response?.data?.message||"Could not load tasks.");}finally{setLoading(false);}};
  useEffect(()=>{const id=setTimeout(load,220);return()=>clearTimeout(id);},[query,status,priority]);
  const stats=useMemo(()=>({total:tasks.length,active:tasks.filter(t=>t.status!=="Completed").length,done:tasks.filter(t=>t.status==="Completed").length}),[tasks]);
  const save=async(payload)=>{if(modal?.task)await api.patch(`/tasks/${modal.task._id}`,payload);else await api.post("/tasks",payload);await load();};
  const toggle=async(task)=>{await api.patch(`/tasks/${task._id}`,{status:task.status==="Completed"?"Todo":"Completed"});await load();};
  const remove=async(task)=>{if(!window.confirm(`Delete "${task.title}"?`))return;await api.delete(`/tasks/${task._id}`);setMenu(null);await load();};
  const greeting= new Date().getHours()<12?"Good morning":new Date().getHours()<18?"Good afternoon":"Good evening";
  return <div className="app-shell">
    <aside className="sidebar"><a className="brand" href="#"><span className="brand-mark"><Layers3 size={21}/></span> taskflow</a><div className="side-label">WORKSPACE</div><button className="nav-active"><ListTodo size={18}/> My tasks</button><div className="side-note"><Sparkles size={17}/><div><b>One thing at a time.</b><span>Small steps make big progress.</span></div></div><div className="sidebar-bottom"><div className="avatar">{user?.name?.[0]?.toUpperCase()}</div><div className="profile-copy"><b>{user?.name}</b><span>{user?.email}</span></div><button className="icon-btn" title="Sign out" onClick={logout}><LogOut size={17}/></button></div></aside>
    <main className="main-area"><header className="topbar"><div className="mobile-brand"><Layers3 size={20}/> taskflow</div><span className="top-date">{new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"})}</span><button className="btn btn-primary top-add" onClick={()=>setModal({})}><Plus size={17}/> New task</button></header>
      <section className="welcome"><span className="eyebrow">YOUR PERSONAL WORKSPACE</span><h1>{greeting}, {user?.name?.split(" ")[0]} <span>✦</span></h1><p>Here's what's happening with your tasks today.</p></section>
      <section className="stat-grid"><div className="stat-card"><div className="stat-icon purple"><ListTodo/></div><span>Total tasks</span><b>{stats.total}</b><small>Matching current filters</small></div><div className="stat-card"><div className="stat-icon amber"><Clock3/></div><span>In progress</span><b>{tasks.filter(t=>t.status==="In Progress").length}</b><small>Keep the momentum</small></div><div className="stat-card"><div className="stat-icon green"><CheckCircle2/></div><span>Completed</span><b>{stats.done}</b><small>Nice work — keep going</small></div></section>
      <section className="task-section"><div className="section-heading"><div><span className="eyebrow">YOUR WORK</span><h2>Tasks <span className="count">{stats.total}</span></h2></div><button className="btn btn-primary desktop-add" onClick={()=>setModal({})}><Plus size={17}/> Add task</button></div>
        <div className="toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tasks..."/></div><div className="filter-wrap"><Filter size={16}/><select value={priority} onChange={e=>setPriority(e.target.value)}><option value="All">All priorities</option><option>High</option><option>Medium</option><option>Low</option></select></div></div>
        <div className="tabs">{filters.map(f=><button key={f} className={status===f?"tab active":"tab"} onClick={()=>setStatus(f)}>{f}</button>)}</div>
        {error&&<div className="error-box">{error}</div>}
        {loading?<div className="empty-state">Loading your tasks...</div>:tasks.length===0?<div className="empty-state"><div className="empty-icon"><ListTodo/></div><h3>{query||status!=="All"||priority!=="All"?"No matching tasks":"Your task list is clear"}</h3><p>{query||status!=="All"||priority!=="All"?"Try changing your search or filters.":"Add a task to start building your day."}</p>{!query&&status==="All"&&<button className="btn btn-primary" onClick={()=>setModal({})}><Plus size={16}/> Create your first task</button>}</div>:
        <div className="task-list">{tasks.map(task=><article className={`task-card ${task.status==="Completed"?"is-complete":""}`} key={task._id}><button className="complete-btn" title="Toggle completed" onClick={()=>toggle(task)}>{task.status==="Completed"?<CheckCircle2/>:<Circle/>}</button><div className="task-content"><div className="task-title-line"><h3>{task.title}</h3><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span></div>{task.description&&<p>{task.description}</p>}<div className="task-meta"><span className={`status ${task.status.toLowerCase().replace(" ","-")}`}>{task.status}</span><span><CalendarDays size={13}/>{dateLabel(task.dueDate)}</span></div></div><div className="task-menu-wrap"><button className="icon-btn" onClick={()=>setMenu(menu===task._id?null:task._id)}><MoreHorizontal size={19}/></button>{menu===task._id&&<div className="task-menu"><button onClick={()=>{setModal({task});setMenu(null);}}><Pencil size={14}/> Edit</button><button className="danger-text" onClick={()=>remove(task)}><Trash2 size={14}/> Delete</button></div>}</div></article>)}</div>}
      </section><footer className="app-footer">Made for focused work <span>✦</span></footer>
    </main>{modal&&<TaskModal task={modal.task} onClose={()=>setModal(null)} onSave={save}/>}</div>;
}
