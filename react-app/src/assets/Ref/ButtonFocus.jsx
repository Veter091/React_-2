import { useRef } from 'react'


export function Task01_FocusInput() {

    const inputRef = useRef(null)

    function handleFocus() {

        inputRef.current.focus()
    }


  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 400 }}>

      <input ref={inputRef} 
      placeholder="Поле ввода" />

      <button
      onClick={handleFocus}
      >Сфокусироваться на поле</button>

    </div>
  );
}