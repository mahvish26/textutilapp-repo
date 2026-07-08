import React, {useState} from 'react'

export default function UtilityBox(props) {
    const [text, setText] = useState('');
    const handleOnChange = (e) => setText(e.target.value); //--- 1st option
    // setText = ("New text"); -- 2nd option

    const convertToUpperCase = () => {
        setText(text.toUpperCase());
    }
    const convertToLowerCase = () => {
        setText(text.toLowerCase());
    }
    const handleClearText = () => {
         setText('');
     }
     const handleCopyText = () => {
        var text = document.getElementById("myBox");
        text.select();
        navigator.clipboard.writeText(text.value);
     }
      const handleExtraSpaces = () => {
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
      }
    
  return (
    <>
    <h1>{props.heading}</h1>
    <div className="container mb-3">
      <textarea className="form-control" id="myBox" rows="8" value={text} onChange={handleOnChange}></textarea>
      <button type="button" className="btn btn-primary my-2 mx-1" onClick={convertToUpperCase}>Convert to Uppercase</button>
      <button type="button" className="btn btn-primary my-2 mx-1" onClick={convertToLowerCase}>Convert to Lowercase</button>
      <button type="button" className="btn btn-primary my-2 mx-1" onClick={handleClearText}>Clear Text</button>
      <button type="button" className="btn btn-primary my-2 mx-1" onClick={handleCopyText}>Copy Text</button>
      <button type="button" className="btn btn-primary my-2 mx-1" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
  </div>
    <div className="container">
        <h2>Your text summary</h2>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").length} Minutes read</p>
        <h2>Preview</h2>
        <p>{text}</p>
    </div>
    </>
    
  )
}
