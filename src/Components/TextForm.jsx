import { useState } from "react";

export default function TextForm(props) {
const handleUpClick = () => {
    console.log("Uppercase was clicked");
    let newText = text.toUpperCase(); 
    setText(newText);  // when uppercase button is clicked, the text will be converted to uppercase and displayed in the textarea
    props.showAlert("Converted to Uppercase!", "Success"); 
}

 const handleLoClick = ()=>{ 
        let newText = text.toLowerCase();
        setText(newText)
        props.showAlert("Converted to lowercase!", "success");
    }

const handleClearClick = ()=>{ 
        let newText = '';
        setText(newText);
        props.showAlert("Text Cleared!", "success");
    }

const handleResetClick = () => {
    let newText = ""; 
    setText(newText);  // when reset button is clicked, the text will be cleared and displayed in the textarea
}

const handleOnchange = (event) => {
    console.log("On change"); 
    setText(event.target.value);    //onChnage function mae {text} + self written value will be displayed
}

    const [text, setText] = useState("Enter text here");
    // text = "new text"; // wrong way to change the state
    // setText("new text"); // correct way to change the state

    return (
        <>
        <div>
            <div className="form-field">
               <label htmlFor="fieldTextarea" className="form-label">MESSAGE</label>
               <textarea className="form-control" value={text} onChange={handleOnchange} id="fieldTextarea" rows="8"></textarea> 
         </div >
         <button className="theme-primary btn-solid btn-styled my-3" onClick={handleUpClick}>Convert to Uppercase</button>
         <button className="theme-primary btn-solid btn-styled my-3 mx-3" onClick={handleResetClick}>Reset Text</button>
         <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleLoClick}>Convert to Lowercase</button>
            <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleClearClick}>Clear Text</button>
        </div>

        <div className="container my-3" style={{color: props.mode==='dark'?'white':'#041625'}}>
            <h2>Your text summary</h2>
            <p>{text.split(/\s+/).filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
            <p>{0.008 *  text.split(/\s+/).filter((element)=>{return element.length!==0}).length} Minutes read</p>
            <h2>Preview</h2>
            <p>{text.length>0?text:"Nothing to preview!"}</p>
        </div>
        </>

)
}
