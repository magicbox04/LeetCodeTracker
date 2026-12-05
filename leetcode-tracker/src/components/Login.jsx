import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export function Login({onLogin}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")
    function changeEmail(e) {
        setEmail(e.target.value)
    }

    function changePassword(e) {
        setPassword(e.target.value)
    }
    

    async function tryLogin() {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password })
            if (error) {
                console.error(error)
                alert("login failed")
                return
            }

        onLogin(data.session)
    }

    return (
        <>
        <input className = "login-email-input" type="email" placeholder="Email" onChange={changeEmail} value={email}/>
        <input className = "login-password-input" type="password" placeholder = "Password" onChange={changePassword} value={password}/>
        <button className="login-button" onClick={tryLogin}>Login</button>
        </>
    )
}