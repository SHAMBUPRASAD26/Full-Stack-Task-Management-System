import React, {useState} from 'react';
import { register } from '../services/auth.service';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [form,setForm] = useState({name:'', email:'', password:''});
  const [msg,setMsg] = useState(null);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      const res = await register(form.name, form.email, form.password);
      setMsg({type:'success', text:'Registered — logging in...'});
      // token returned by backend, store it
      if (res?.data?.token) {
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('email', res.data.email);
      }
      setTimeout(()=>nav('/dashboard'), 700);
    } catch (err) {
      setMsg({type:'error', text: err.response?.data || err.message});
    }
  };

  return (
    <div>
      <h2>Register</h2>
      {msg && <div className={msg.type === 'error' ? 'error' : 'success'}>{JSON.stringify(msg.text)}</div>}
      <form onSubmit={submit}>
        <input placeholder="Full name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required/>
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/>
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required/>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
