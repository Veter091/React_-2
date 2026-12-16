import { useState, useEffect } from "react"

export default function TaskforTitle() {

  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = `Count: ${count}`
  }, [count])



  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <h3>Task 03 — Title Sync</h3>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>
    </div>
  )
}