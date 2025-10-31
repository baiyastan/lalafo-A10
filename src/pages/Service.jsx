import React,{useState, useEffect} from 'react'
import axios from 'axios'
import { DiApple } from "react-icons/di";

const API = "https://dummyjson.com/quotes"

function Service() {
    const [box, setBox] = useState([])

    async function getQuotes() {
        try {
            const res = await axios.get(API)
            console.log(res);
            setBox(res.data.quotes)
            
        } catch (error) {
            console.log(error);            
        }
    }

    useEffect(() => {
        getQuotes()
    }, [])


  return (
    <div>
      {
        box.map((item) => (
            <div key={item.id}>
                <p>{item.quote}</p>
                <p>{item.author}</p>
                <DiApple className='apple' />
            </div>
        ))
      }
    </div>
  )
}

export default Service
