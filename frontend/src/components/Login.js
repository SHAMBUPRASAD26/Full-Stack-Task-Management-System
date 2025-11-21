import React, {useState} from 'react';
import { login } from '../services/auth.service';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [form,setForm] = useState({email:'', password:''});
  const [msg,setMsg] = useState(null);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      const res = await login(form.email, form.password);
      if (res?.data?.token) {
        nav('/dashboard');
      } else {
        setMsg({type:'error', text: 'Login failed: no token returned'});
      }
    } catch (err) {
      setMsg({type:'error', text: err.response?.data || err.message});
    }
  };

  return (
    <div>
      <h2>Login</h2>
      {msg && <div className={msg.type === 'error' ? 'error' : 'success'}>{JSON.stringify(msg.text)}</div>}
      <form onSubmit={submit}>
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/>
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required/>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
