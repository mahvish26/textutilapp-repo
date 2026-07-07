import React from 'react'

export default function UtilityBox() {
    const [text, setText] = React.useState('');

    const convertToUpperCase = () => {
        setText(text.toUpperCase());
    }
    const convertToLowerCase = () => {
        setText(text.toLowerCase());
    }
  return (
    <div>
      <textarea className="form-control" id="myBox" rows="8" value={text} onChange={(e) => setText(e.target.value)}></textarea>
      <button type="button" className="btn btn-primary my-2" onClick={convertToUpperCase}>Convert to Uppercase</button>
            <button type="button" className="btn btn-primary my-2" onClick={convertToLowerCase}>Convert to Lowercase</button>

    </div>
  )
}
