import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { LeetCodeStatusList } from './components/LeetCodeStatusList.jsx'
import { LeetCodeAdd } from './components/LeetCodeAdd.jsx'
import { NeedReview } from './components/NeedReview.jsx'
import { ManageLink } from './components/ManageLink.jsx'
import { ManagePage } from './pages/ManagePage.jsx'
import { supabase } from "./lib/supabaseClient"

import './App.css'

function App() {
  const [leetCodeList, setLeetCodeList] = useState([])


  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from("leetcode_problems")
        .select()

      if (error) {
        console.error(error)
        alert("Save failed")
        return
      }
      setLeetCodeList(data)
    }

    load()
  }, [])

  return (
    
    <Routes>
      <Route path="/" element={
        <>
        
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
