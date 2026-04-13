function Button2() {

    const handleClick = (e => console.log(e.target.textContent = "okot"))

   

    return(<button  onDoubleClick={(e) => handleClick(e)}>Click me</button>)

}
export default Button2;