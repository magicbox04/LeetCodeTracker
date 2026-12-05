import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { LeetCodeStatusList } from './components/LeetCodeStatusList.jsx'
import { LeetCodeAdd } from './components/LeetCodeAdd.jsx'
import { NeedReview } from './components/NeedReview.jsx'
import { ManageLink } from './components/ManageLink.jsx'
import { ManagePage } from './pages/ManagePage.jsx'
import { supabase } from "./lib/supabaseClient"
import { Login } from './components/Login.jsx'
import { LeetCodeLogout } from './components/LeetCodeLogout.jsx'
import './App.css'

function App() {
  const [leetCodeList, setLeetCodeList] = useState([])
  const [session, setSession] = useState(null)
  
  useEffect(() => {
    async function load() {
      if (!session) return
      const { data, error } = await supabase
        .from("leetcode_problems")
        .select()

      if (error) {
        console.error(error)
        alert("load failed")
        return
      }
      setLeetCodeList(data)
    }

    load()
  }, [session])

  useEffect(() => {
    async function checkLoginInfo() {
      const { data } = await supabase.auth.getSession()
      setSession(data.session)
    }
    checkLoginInfo()
  }, [])

  if (!session) {
    return <Login onLogin={setSession} />
  }
  return (
    
    <Routes>
      <Route path="/" element={
        <>
          <LeetCodeLogout setSession={setSession}/>
          <ManageLink />
          <NeedReview leetCodeList={leetCodeList} setLeetCodeList={setLeetCodeList} />
          <LeetCodeAdd leetCodeList={leetCodeList} setLeetCodeList={setLeetCodeList} />
          <LeetCodeStatusList leetCodeList={leetCodeList} setLeetCodeList={setLeetCodeList} />
        </>
      } />
      <Route path="/manage" element={<ManagePage key="leetCodeManage" leetCodeList={leetCodeList} setLeetCodeList={setLeetCodeList} />} />
    </Routes>
  )
}

export default App
