import React, {useEffect, useState} from 'react';
import API from '../services/api';
import TaskForm from './TaskForm';
import { logout, getCurrentUserEmail } from '../services/auth.service';
import { useNavigate } from 'react-router-dom';

export default function Dashboard(){
  const [tasks, setTasks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState(null);
  const nav = useNavigate();

  const load = async () => {
    try {
      const res = await API.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      setMsg({type:'error', text: err.response?.data || err.message});
      if (err.response?.status === 401) {
        logout(); nav('/login');
      }
    }
  };

  useEffect(()=> { load(); }, []);

  const createOrUpdate = async (taskData) => {
    try {
      if (taskData.id) {
        await API.put(`/tasks/${taskData.id}`, taskData);
        setMsg({type:'success', text:'Task updated'});
      } else {
        await API.post('/tasks', taskData);
        setMsg({type:'success', text:'Task created'});
      }
      setEditing(null);
      await load();
    } catch (err) {
      setMsg({type:'error', text: err.response?.data || err.message});
    }
  };

  const del = async (id) => {
    if (!window.confirm('Delete?')) return;
    try {
      await API.delete(`/tasks/${id}`);
      setMsg({type:'success', text:'Deleted'});
      await load();
    } catch (err) {
      setMsg({type:'error', text: err.response?.data || err.message});
    }
  };

  const handleLogout = () => {
    logout();
    nav('/login');
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div>Welcome <b>{getCurrentUserEmail()}</b></div>
        <div>
          <button className="secondary" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {msg && <div className={msg.type === 'error' ? 'error' : 'success'}>{JSON.stringify(msg.text)}</div>}

      <h3>Create Task</h3>
      <TaskForm onSaved={createOrUpdate} />

      <h3>Your Tasks</h3>
      <ul className="task-list">
        {tasks.map(t => (
          <li key={t.id}>
            <div>
              <b>{t.title}</b> {t.completed ? <span style={{color:'#16a34a'}}>[Done]</span> : null}
              <div style={{fontSize:13, color:'#666'}}>{t.description}</div>
              <div style={{fontSize:12, color:'#999'}}>CreatedBy: {t.createdBy}</div>
            </div>
            <div>
              <button onClick={()=>setEditing(t)}>Edit</button>
              <button onClick={()=>del(t.id)} style={{marginLeft:8}}>Delete</button>
            </div>
          </li>
        ))}
      </ul>

      {editing && (
        <div style={{marginTop:20}}>
          <h3>Edit Task</h3>
          <TaskForm existing={editing} onSaved={createOrUpdate} />
          <button onClick={()=>setEditing(null)} style={{marginTop:8}}>Cancel</button>
        </div>
      )}
    </div>
  );
}
