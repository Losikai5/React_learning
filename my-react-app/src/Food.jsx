function Food() {
    const food1 = "Pizza";
    const food2 = "Sushi";
    const food3 = "Pasta";
  return (
    <div>
      <h2>Food</h2>
      <p>Food is essential for life. It provides the nutrients and energy needed for growth, repair, and overall health.</p>
      <ul>
        <li>{food1}</li>
        <li>{food2}</li>
        <li>{food3}</li>
      </ul>
    </div>
  );
}

export default Food;