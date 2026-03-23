import React, { useEffect } from 'react'

export default function Fetchdata() {
    const [data, setData] = React.useState([])

    useEffect(() => {
    let x=    fetch("https://jasonfaker.com/jobs")
    .then((response) => response.json())
    .then(data => setData(data))
    console.log(x)
    
    });
    console.log(data)
  return (
    <div>
      <h2>All books</h2>
    </div>
  )
}
