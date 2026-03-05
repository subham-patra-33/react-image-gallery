import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Card from './Components/Card';

function App() {
  const [index, setindex] = useState(1)

  const [userdata, setuserdata] = useState([])

  const getdata = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`);
    setuserdata(response.data);
    console.log(response.data);
  }

  useEffect(function () {
    getdata()
  }, [index])

  let imgdata = <h3 className='text-gray-400 text-2xl absolute top-1/2 left-1/2
  -translate-x-1/2 -translate-y-1/2 '>Loading ..... </h3>

  if (userdata.length > 0) {

    imgdata = userdata.map((elem, idx) => {

      return <div key={idx}>
        <Card elem={elem} />

      </div>
    })
  }

  return (
    <div className='bg-black h-screen p-4 text-white overflow-auto'>

      <h2 className="fixed px-4 py-2 rounded-xl font-bold bg-gray-500">{index}</h2>

      <button onClick={getdata} className='p-2 mt-12 rounded-2xl bg-green-400 text-white active:scale-95'>

        picsum photos API</button>

      <div className="flex flex-wrap gap-4 mt-4">
        {imgdata}

      </div>

      <div className="p-4 flex justify-center gap-8 mt-8">

        <button
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          className='px-6 py-2 rounded-xl bg-yellow-300 text-black text-bold active:scale-95 gap-4 cursor-pointer'
          onClick={() => {
            console.log('previous page')
            if (index > 1) {
              setuserdata([]);

              setindex(index - 1)

            }
          }}
        >Prev</button>
        <h3 className="text-white">Page {index}</h3>
        <button className='px-6 py-2 rounded-xl bg-yellow-300 text-black active:scale-95 cursor-pointer'
          onClick={() => {
            console.log('Next page')
            setuserdata([]);
            setindex(index + 1);
          }}
        >Next</button>
      </div>
      <div className="p-4 justify-center mt-2 flex ">
        <button className='px-4 py-2 rounded-xl bg-green-400 text-white active:scale-95' onClick={() => {
          if (index > 1) {
            setuserdata([]);

            setindex(1)
          }
        }
        }
        >Refresh</button>
      </div>
    </div>


  )
}

export default App