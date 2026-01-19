import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

function Login() {
  const loginUser = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <form onSubmit={loginUser} className="auth-form">
      <h2>Login</h2>
      <input name="email" type="email" required />
      <input name="password" type="password" required />
      <button>Login</button>
    </form>
  );
}

export default Login;
