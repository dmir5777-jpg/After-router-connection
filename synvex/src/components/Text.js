import React , {useState} from 'react'

export default function Text(props) {
    const handleClick = () =>{
       
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to UPPER CASE " , "success")
       
    }
    const handlelowClick = () =>{
        
        let newText = text.toLowerCase();
        setText(newText);
         props.showAlert("Converted to lower case " , "success")
    }

    const handleOnchange = (event) =>{
        // setText("On Change")
        setText(event.target.value);
    }
    const handleExtraSpaces = ()=>{
        let words = text.split(' ');
        let joinedWords = '';
        // console.log(words);
        words.forEach((elem)=>{
            if(elem[0] !== undefined){
                joinedWords += elem + " ";
                console.log(joinedWords);
            }
        })
        setText(joinedWords);
         props.showAlert("Extra Spaces handled " , "success")
       
    }
    const handleClearClick = ()=>{
        let newtext = "";
        setText(newtext)
        props.showAlert("Cleared Text" , "success")
    }

    const handleCopyClick = () => {
    const textarea = document.getElementById("myBox")
    let newText = text
    textarea.select()
    navigator.clipboard.writeText(newText);
    props.showAlert("Copied to Clipboard.", "success")  
}

const [text , setText ] = useState('');

    return (
        <>
        <div className="container" style={{ color : props.mode==='dark' ? 'white': '#03274a'}}>
            <h2>{props.heading} </h2>
         <div className="mb-3">
        <textarea className="form-control" value={text} onChange={handleOnchange} style={{ backgroundColor : props.mode==='dark' ? 'grey': 'white'  ,  color : props.mode==='dark' ? 'white': 'black'}}  id="myBox" rows="8"></textarea>
            </div>
            <button className='btn btn-primary mx-1 my-1' onClick={handleClick} >Convert to Uppercase</button>
            <button className='btn btn-primary mx-1  my-1' onClick={handlelowClick} >Convert to lowercase</button>
              <button className='btn btn-primary mx-1 my-1' onClick={handleExtraSpaces} >Remove extra Space </button>
               <button className='btn btn-primary mx-1  my-1' onClick={handleClearClick} >Clear Text </button>

               <button className='btn btn-primary mx-1  my-1' onClick={ handleCopyClick} > Copy Text </button>




        </div>

       <div className="container my-3" style={{ color : props.mode==='dark' ? 'white': '#03274a'}}>
        <h1>This is the summary of Text </h1>
        <p> This Text has {text.split(" ").filter((element)=>{return element.length!==0}).length}  words  and {text.length} chracters</p>
        <h2>Time Taken to Read </h2>
        <p>  { 0.008 * text.split(" ").length}  minutes read </p>

        <h3>Preview</h3>
        <p>{text.length > 0 ? text : "Enter Something To Preview It"}</p>

       </div>


        
        </>
  )
}
