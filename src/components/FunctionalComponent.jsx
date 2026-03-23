import React from 'react'

export default function FunctionalComponent({name, course}) {
    const[count, setCount] = React.useState(0)
  return (
    <div>
      <h3>Name: {name}</h3>
      <p>Course: {course}</p>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}
  