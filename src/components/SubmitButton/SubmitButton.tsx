import { useFormStatus } from "react-dom";

export function SubmitButton( { styleSubmitButton }: { styleSubmitButton: string } ) {
  const { pending } = useFormStatus();
  
  return (
    <button
      type="submit"
      disabled={pending}
      className={styleSubmitButton}
    >
      {pending ? "Logging in..." : "Login"}
    </button>
  );
}