import React, {useState} from 'react';
import API from '../services/api';

export default function AdminAssign(){
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      const res = await API.post(`/admin/assign-admin?email=${encodeURIComponent(email)}`);
      setMsg({type:'success', text: res.data});
    } catch (err) {
      setMsg({type:'error', text: err.response?.data || err.message});
    }
  };

  return (
    <div>
      <h2>Assign Admin (Admin-only)</h2>
      {msg && <div className={msg.type === 'error' ? 'error' : 'success'}>{JSON.stringify(msg.text)}</div>}
      <form onSubmit={submit}>
        <input placeholder="User email to make admin" value={email} onChange={e=>setEmail(e.target.value)} />
        <button type="submit">Make Admin</button>
      </form>
    </div>
  );
}
