import React, {useState} from 'react';

export default function TextForm (props){
  // Covert In Upper Case
    const handleUpClick = ()=>{
        //   console.log("Uppercase was clicked " + text);
          let newText = text.toUpperCase();
          setText(newText);
          props.showAlert("Converted to uppercase!","success");
    }
    //  Convert in Lower Case
    const handleLoClick = ()=>{
         let newText = text.toLowerCase();
         setText(newText);
         props.showAlert("Coverted to lowercase!","success");
    }
    // Clear Text

    // To bold the text
    const boldText = ()=>{
        let newText = text.bold();
        setText(newText);
    }
    // To Copy the text
    const handleCopy = ()=>{
        let text = document.getElementById("myBox");
        text.select();
        navigator.clipboard.writeText(text.value);
        props.showAlert("Copied to clipboard","success");
    }
    // Handel Extra Spaces
    const handleExtraSpace = ()=>{
      let newText = text.split(/[ ]+/);
      setText(newText.join(" "));
      props.showAlert("Extra spaces removed","success");
    }
    // Handel Clear Text
    const HandleClearText = ()=>{
       setText("");
       props.showAlert("Cleared all the text","success");

    }
    // Change the State By using events 
    const handleOnChange = (event)=>{
        //   console.log("On Change");
          setText(event.target.value);
    }

    const [text,setText] = useState('');
  return (
    <>
        <div className="container" style={{color: props.mode === 'dark'?'white':'#042743'}}>
             <h1>{props.heading}</h1>
             <div className="mb-3">
             <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor:props.mode === 'dark'? 'grey':'white',color: props.mode === 'dark'?'white':'black'}} id="myBox" rows="8"></textarea>
             </div>
             <button button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleUpClick}>Convert to Uppercase</button>
              <button button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleLoClick}>Convert to Lowercase </button>
              <button button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={boldText}>Bold the text</button>
              <button button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleCopy}>Copy the text</button>
              <button button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleExtraSpace}>Remove Extra Spaces</button>
              <button button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={HandleClearText}>Handle Clear Text</button>
         </div>
        <div className="container my-3" style={{color: props.mode === 'dark'?'white':'#042743'}}>
              <h2>Your text summary</h2>
              <p><b>{text.split(" ").filter((element)=>{return element.length !== 0}).length}</b> words and <b>{text.length}</b> characters</p>
              <p><b>{0.008 * text.length}</b> Minutes time to read</p>
              <h3>Preview</h3>
              {/* <p>{text}</p> */}
              <p>{text.length>0?text:"Enter something in the textbox above to preview it here"}</p>
              {/* <p dangerouslySetInnerHTML={{ __html: text }} /> */}
              
        </div>
      </>
  )
}

