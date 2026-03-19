import { useState, useEffect } from 'react'
import axios from 'axios'

const apiUrl = 'https://ollama.luigimicco.it'

function App() {
  const [text, setText] = useState('')
  const [models, setModels] = useState([])
  const [currentModel, setCurrentModel] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'user',
      message: 'aaa'
    },
    {
      role: 'ia',
      message: 'aaaai'
    }
  ])

  useEffect(() => {
    axios.get(`${apiUrl}/api/tags`)
      .then((response) => {
        setModels(response.data.models)
        console.log(response.data.models)
      })
  }, [])



  function handleSubmit(e) {
    e.preventDefault()
    console.log(text, currentModel)
    const query = {
    "model": currentModel.split(':')[0],
      "messages": [
        {
          "role": "user",
          "content": text,
          "stream": false,
          "format": 'json'
        }
      ]
  }
    axios.post(`${apiUrl}/api/chat`, query )
    .then(response => {
      console.log(response.data)
      /* const answerArr = JSON.parse('['+response.data.replace("}{","},{")+']')
      console.log(answerArr);
      
      let answer = ''

      answerArr.forEach((obj)=>{
        answer += obj.message.content
      })
      console.log(answer) */
    })
  }


  return (
    <>
      {
        messages.map((message, index) => (
          <div key={index}>
            {message.role}
          </div>
        ))
      }
      <hr />
      {/* <div>{text}, {models} </div> */}
      <form onSubmit={handleSubmit}>
        <textarea value={text} onChange={(e) => setText(e.target.value)}> </textarea>
        <select value={currentModel} onChange={(e) => setCurrentModel(e.target.value)}>
          {
            models.map( (element, index) => (
            <option key={index} value={element.model}>{element.model} {element.details.parameter_size}</option>
            ))
          }
        </select>
        <button type="submit">Invia</button>
      </form>
    </>
  )
}

export default App
