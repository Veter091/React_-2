import { useRef } from 'react'

export function Task03_ReadInputValue() {

    const textRef = useRef(null)

    function handleConsole() {
        console.log(textRef.current)
    }

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 400 }}>
      <input 
      onChange={(e) => textRef.current = e.target.value}
      placeholder="Введи текст" />
      <button
      onClick={handleConsole}
      >Считать значение</button>
    </div>
  );
}