import { AppShell } from "../component/AppShell";



export default function Home({user, onLogout}) {
  return (
    <>
      <AppShell user={user} onLogout={onLogout}/>
    </>
  );
}
