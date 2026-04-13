import profile from './assets/unnamed.png';
function Profilepic(){

    const handleclick = (e) => e.target.style.display = "none";

    return(
        
             <img  onClick={(e) => handleclick(e)} src={profile} alt="Losika"/>
             
            
           
    );

}
export default Profilepic;