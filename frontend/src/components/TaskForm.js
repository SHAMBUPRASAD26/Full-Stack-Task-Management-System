import React, {useState, useEffect} from 'react';

export default function TaskForm({onSaved, existing}) {
  const [task, setTask] = useState(existing || {title:'', description:'', completed:false});
  useEffect(()=> setTask(existing || {title:'', description:'', completed:false}), [existing]);

  const submit = async (e) => {
    e.preventDefault();
    if (!task.title) return alert('Title required');
    await onSaved(task); // parent handles API call
    setTask({title:'', description:'', completed:false});
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Title" value={task.title} onChange={e=>setTask({...task, title:e.target.value})} />
      <textarea placeholder="Description" value={task.description} onChange={e=>setTask({...task, description:e.target.value})} />
      <label>
        <input type="checkbox" checked={task.completed} onChange={e=>setTask({...task, completed:e.target.checked})} />
        Completed
      </label>
      <div style={{marginTop:8}}>
        <button type="submit">{task.id ? 'Update' : 'Create'}</button>
      </div>
    </form>
  );
}
