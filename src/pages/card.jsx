import React from 'react'

const card = (props) => {
    let item = props.item
  return (
    <div className='card'>
        <p>title: {item.title}</p>
        <p>Price: {item.price}</p>
        <img width={100} src={item.images[0]}></img>
        <hr/>
    </div>
  )
}

export default card