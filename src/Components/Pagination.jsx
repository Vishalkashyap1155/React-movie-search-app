import React from 'react'
import './Pagination.css'
const Pagination = (props) => {
  return (
   <div className="pagination button-container">

  <button style={{height:"100%"}} disabled={props.page <= 1 || props.loader} onClick={()=>{props.setPage(pre => pre - 1); }}>&lt; &lt;  previous </button>
  <button>page {props.page}</button>
  <button style={{height:"100%"}} disabled={props.movies.length < 10 || props.loader} onClick={()=>{props.setPage(pre => pre + 1); }}>Next &gt; &gt;</button>
</div>
      
    
  )
}

export default Pagination
