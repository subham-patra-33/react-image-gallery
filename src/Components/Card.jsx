import React from 'react'

function Card(props) {
    console.log(props);
    
  return (
    <div>
         <a href={props.elem.url} target="_blank">

          <div

            className='h-40 w-44 bg-white rounded-xl' key={props.idx}>
            <img src={props.elem.download_url} alt="ii" className="h-full w-44 object-cover rounded-xl overflow-hidden" />
          </div>
          <div>
            <h1 className="font-bold">{props.elem.author}</h1>
          </div></a>
    </div>
  )
}

export default Card