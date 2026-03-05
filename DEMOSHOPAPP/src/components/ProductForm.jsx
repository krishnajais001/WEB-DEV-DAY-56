import React,{useState} from 'react'
import "../components/ProductForm.css"

const ProductForm = () => {
    const [title,setTitle]=useState('');
    const [date1,setDate]=useState('');


    function titlechange(event){
        setTitle(event.target.value);
        // console.log(event.target.value); 
    }

    function dateChangeHandler(event){
        setDate(event.target.value);
    }
  return (
    <form>
      <label htmlFor="title">Title</label>
      <input type="text" id='title' onChange={titlechange} />
      <br />
      <label htmlFor="date">Date</label>
      <input type="date" id='date' onChange={dateChangeHandler} />

      <div className='btn'>
        <button>Add to Cart</button>
      </div>
    </form>
  )
}

export default ProductForm
