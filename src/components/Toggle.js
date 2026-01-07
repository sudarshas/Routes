import React, { useState } from 'react'

const Toggle = () => {
    const [isDark,setisDark] = useState(false);
    const toggleStyle = {
        backgroundColor: isDark ? '#333' : '#fff',
        color: !isDark ? '#333' : '#fff',
    }
  return (
    <div style={toggleStyle}>
        <button onClick={setisDark(!isDark)}>Switch to {isDark? 'light mode' : 'Dark Mode'}</button>
        { isDark ? 'Dark Mode' : 'Light Mode'}
    </div>
  )
}

export default Toggle