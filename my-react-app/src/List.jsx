function List(props) {

   const itemsList = props.items;
   const category = props.category;

   const listitems = itemsList.map((item, index) => (
    <li key={index}>{item.id}: {item.name} : {item.calories} calories</li>
   ));
    return (
        <div>
            <h1 style={{ color: 'blue' }}>{category}</h1>
            <ul style={{ listStyleType: 'square' }}>
                {listitems}
            </ul>
        </div>
    );

  
}
export default List;
