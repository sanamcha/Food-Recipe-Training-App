import React, {useState} from "react";
import RequestApi from "../api/RequestApi";

export default function EditMealPost({m, onSave}) {
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  async function save(event) {
    event.preventDefault();
    const {meal, instructions} = Object.fromEntries(new FormData(event.target));
    try {
      const result = await RequestApi.request(`meals/${m.id}`,
        {meal, instructions, area: m.area, category: m.category}, "patch");
      onSave(result.meal);
      setEditing(false);
    } catch {
      setError("Could not save changes.");
    }
  }
  return editing ? <form onSubmit={save} className="w-100">
    <label>Meal<input className="form-control" name="meal" defaultValue={m.meal} required maxLength={20}/></label>
    <textarea aria-label="Instructions" className="form-control" name="instructions" defaultValue={m.instructions} required/>
    <button className="btn btn-primary">Save</button>
    <button type="button" className="btn" onClick={() => setEditing(false)}>Cancel</button>
    <span role="alert">{error}</span>
  </form> : <button className="btn btn-warning" onClick={() => setEditing(true)}>Edit</button>;
}
