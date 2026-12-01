import { useState } from "react";
import { Save, UserRound } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "../features/auth/authSlice";

export default function Profile() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [name, setName] = useState(user?.name || "");
  const [message, setMessage] = useState("");
  async function submit(event) {
    event.preventDefault();
    const result = await dispatch(updateProfile({ name }));
    setMessage(result.error ? result.payload : "Your profile has been updated.");
  }
  return <div className="page-content"><section className="page-heading"><div><p className="eyebrow">YOUR ACCOUNT</p><h1>Profile</h1><p className="muted">A little space that is yours.</p></div></section>
    <section className="profile-card"><div className="profile-card-icon"><UserRound size={24} /></div><form className="habit-form" onSubmit={submit}><label>Your name<input value={name} onChange={(event) => setName(event.target.value)} maxLength={60} required /></label><label>Email address<input value={user?.email || ""} disabled /></label>{message && <p className="muted">{message}</p>}<button className="primary-button"><Save size={16} /> Save changes</button></form></section>
  </div>;
}
