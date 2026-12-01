import { useEffect, useState } from "react";
import { ArrowRight, Flower2 } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import api from "../api";
import { fetchHabits } from "../features/habits/habitSlice";

export default function JoinInvite() {
  const { code } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector((state) => state.auth.token);
  const [status, setStatus] = useState("Joining your shared habit...");
  useEffect(() => {
    if (!token) return;
    api.post("/habits/join", { inviteCode: code }).then(({ habit }) => {
      setStatus(`You're now part of “${habit.title}”.`);
      dispatch(fetchHabits());
      window.setTimeout(() => navigate(`/habits/${habit.id}`), 900);
    }).catch((error) => setStatus(error.message));
  }, [code, dispatch, navigate, token]);
  if (!token) return <main className="auth-page"><section className="auth-card"><div className="brand-mark"><Flower2 size={22} /></div><h1>Join a habit together</h1><p className="muted auth-copy">Sign in or create an account to join this shared routine.</p><Link className="primary-button wide" to={`/login?redirect=/join/${code}`}>Sign in to continue <ArrowRight size={16} /></Link><p className="auth-switch">New here? <Link to={`/register?redirect=/join/${code}`}>Create an account</Link></p></section></main>;
  return <main className="auth-page"><section className="auth-card"><div className="brand-mark"><Flower2 size={22} /></div><p className="eyebrow">HABITS ARE BETTER TOGETHER</p><h1>Shared rhythm</h1><p className="muted auth-copy">{status}</p></section></main>;
}
