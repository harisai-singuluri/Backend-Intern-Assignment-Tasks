import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Dashboard(){
  const [tasks, setTasks] = useState([]);
  const [form,setForm] = useState({ title: '', description: '' });

  const load = async ()=>{ try{ const res = await API.get('/tasks'); setTasks(res.data.tasks); }catch(e){ console.error(e); } };

  useEffect(()=>{ load(); },[]);

  const create = async e =>{
    e.preventDefault();
    try{ await API.post('/tasks', form); setForm({ title: '', description: '' }); load(); }catch(e){ console.error(e); }
  };

  const toggle = async (id, completed) =>{
    await API.put(`/tasks/${id}`, { completed: !completed });
    load();
  };

  const remove = async id =>{ await API.delete(`/tasks/${id}`); load(); };

  return (
    <div style={{maxWidth:800, margin:'20px auto', padding:20}}>
      <h2>Dashboard</h2>
      <form onSubmit={create} style={{marginBottom:20}}>
        <input placeholder="Title" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} />
        <input placeholder="Description" value={form.description} onChange={e=>setForm({...form, description: e.target.value})} />
        <button>Create</button>
      </form>

      <ul>
        {tasks.map(t => (
          <li key={t._id} style={{marginBottom:10}}>
            <strong>{t.title}</strong> — {t.description}
            <button onClick={()=>toggle(t._id, t.completed)} style={{marginLeft:10}}>{t.completed ? 'Undo' : 'Done'}</button>
            <button onClick={()=>remove(t._id)} style={{marginLeft:10}}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
