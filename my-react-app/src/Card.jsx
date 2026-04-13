import profile from './assets/unnamed.png';
function Card() {
  return (
    <div className="card">
      <img src={profile} alt="Losika" className="card--image" />
      <h2>Losika</h2>
      <p>Doing computer science.</p>
    </div>
  );
}
export default Card;