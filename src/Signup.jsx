import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

function Signup() {
  const signupUser = async (e) => {
    e.preventDefault();

    try {
      await createUserWithEmailAndPassword(
        auth,
        e.target.email.value,
        e.target.password.value
      );
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <form onSubmit={signupUser} className="auth-form">
      <h2>Signup</h2>
      <input name="email" type="email" required />
      <input name="password" type="password" required />
      <button>Signup</button>
    </form>
  );
}

export default Signup;
