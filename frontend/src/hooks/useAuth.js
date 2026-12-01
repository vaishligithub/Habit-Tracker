import { useSelector } from "react-redux";

export default function useAuth() {
  return useSelector((state) => ({ user: state.auth.user, token: state.auth.token, status: state.auth.status }));
}
