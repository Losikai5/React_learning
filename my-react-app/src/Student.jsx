import PropTypes from 'prop-types';




function Student({name, age, grade}) {
  return (
    <div className="student">

      <h2>Name:{name}</h2>
      <p>Age: {age}</p>
      <p>Grade: {grade}</p>
      <p>{age > 21 ? 'Adult' : 'Not an adult'}</p>

    </div>
    
  );
}

Student.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number,
  grade: PropTypes.string
};
Student.defaultProps = {
  name: 'Unknown',
  age: 0,
  grade: 'N/A'
};


export default Student;