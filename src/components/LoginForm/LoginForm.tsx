import { use, useActionState } from 'react'
import styles from './LoginForm.module.css'
import { SubmitButton } from '../SubmitButton/SubmitButton';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

interface LoginState {
  user: User | null;
  error?: string;
  loggedOut?: boolean;
}

const userPromise = fetchUser();

async function fetchUser() {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/1`);
    if (!response.ok) {
      return null;
    }
    return await response.json();
  } catch {
    return null;
  }
}

async function loginAction(prevState: LoginState | null, formData: FormData): Promise<LoginState | null> {
  const intent = formData.get('intent') as string;
  if (intent === 'logout') {
    return { user: null, loggedOut: true };
  }

  const email = formData.get('email') as string;
  if (email && !email.includes('@')) {
    return { user: null, error: "Некорректная почта" };
  }

  const user = await fetch('https://jsonplaceholder.typicode.com/users/1')
    .then(res => res.json());

  return { user: user };
}

export function LoginForm() {
  const [state, formAction, isPending] = useActionState<LoginState | null, FormData>(loginAction, null);

  const initialUser = use(userPromise);

  const currentUser = state?.user || initialUser;
  const wasLoggedOut = state?.loggedOut;
  const isAuthorized = (state?.user || initialUser) && !wasLoggedOut;

  const username = currentUser?.name || currentUser?.username;

  return (
    isAuthorized ? (
      <div className={styles.container}>
        <form action={formAction}>
          <h1>Welcome back, {username}!</h1>
          <button className={styles.buttonLogout}
            formAction={(formData) => {
              formData.set('intent', 'logout');
              formAction(formData);
            }}
          >Logout</button>
        </form>
      </div>
    ) : (
      <div className={styles.container}>
        <h1 className={styles.title}>Login</h1>
        <form className={styles.form} action={formAction}>
          <div className={styles.field}>
            <label htmlFor="email" className={styles.label}>Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className={styles.input}
              disabled={isPending}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="password" className={styles.label}>Password</label>
            <input
              type="password"
              id="password"
              name="password"
              className={styles.input}
              disabled={isPending}
            />
          </div>
          <SubmitButton styleSubmitButton={styles.button} />
        </form>
        {state?.error && <div className={styles.errorMessage}>{state.error}</div>}
      </div >
    )
  )
}