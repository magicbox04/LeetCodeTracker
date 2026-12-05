import { supabase } from "../lib/supabaseClient"

export function LeetCodeLogout({setSession}){

    async function logout(){
        await supabase.auth.signOut()
        setSession(null)
    }

    return (
    <>
    <button onClick={logout} className="logout">Logout</button>
    </>)
}