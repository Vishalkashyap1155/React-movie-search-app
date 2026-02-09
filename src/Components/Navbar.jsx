import React from 'react'
import './Navbar.css'
const Navbar = (props) => {

    const handelChange = (e) => {
        props.setMovie(e.target.value)
        props.setPage(1)
        props.seterror("")
        if(e.target.value == ""){
    
        props.seterror("")

        }
    }

  
    
    return (
        <div className='navbar'>
            <div className="logo"><a href="#">Movies.com</a></div>

            <div className="search">
                <input type="text" onChange={handelChange} onKeyDown={(e) => {
                    if (e.key == "Enter") { 
                        props.setPage(1);  
                        }
                }} placeholder='Search movie here' value={props.movie} />

                <button onClick={() => { props.setPage(1) }} disabled={props.loader}>Search</button>
            </div>

            <ul>
                <a href="#"><li>Home</li></a>
                <a href="#"><li>About</li></a>
                <a href="#"><li>Contact Us</li></a>
            </ul>
        </div>
    )
}

export default Navbar
