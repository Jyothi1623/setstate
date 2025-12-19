let data=""
await fetch("https://fakestoreapi.com/products")
.then((data)=>data.json()).then((jsondata)=>{
    data=jsondata})
    console.log(data)
import "./customstyle.css/"
import Customcard from './customcard.jsx'
function DisplayProducts(){
    return(
        <div className="cardcontainer">
        {data.map((each)=> 

            <Customcard product={each}/>

        // <div className="card">
        //     <h7>{each.title}</h7>
        //     <img src={each.image}></img>
        //     <p>{each .description}</p>

        // </div>
        )}
        </div>
    )
        

}
export default DisplayProducts