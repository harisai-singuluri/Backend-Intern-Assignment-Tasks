import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [form,setForm] = useState({ email: '', password: '' });
  const [msg,setMsg] = useState(null);
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try{
      await API.post('/auth/login', form);
      nav('/dashboard');
    }catch(err){ setMsg(err.response?.data?.message || 'Error'); }
  };
  return (
    <div style={{maxWidth:600, margin:'20px auto', padding:20}}>
      <h2>Login</h2>
      {msg && <div>{msg}</div>}
      <form onSubmit={submit}>
        <div><input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} /></div>
        <div><input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password: e.target.value})} /></div>
        <button>Login</button>
      </form>
    </div>
  );
}
