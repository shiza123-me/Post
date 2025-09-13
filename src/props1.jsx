import React from 'react'
const Props1 = ({title, count, onIncrement, onDecrement,onReset}) => {
  return (
    <>
    
<p>Title: {title}</p>
      <p>Count: {count}</p>
     
      <button  className='btn'onClick={onIncrement}>Increment</button>
      <button  className='btn' onClick={onDecrement}>Decrement</button>
      <button   className='btn' onClick={onReset}>Reset</button>
    </>
  )
}

export default Props1

/*import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Props1 = ({ name, age, city }) => {
  return (
    <div className="card shadow-sm p-3 mb-4" style={{ width: '18rem' }}>
      <div className="card-body">
        <h5 className="card-title text-primary">{name}</h5>
        <p className="card-text"><strong>Age:</strong> {age}</p>
        <p className="card-text"><strong>City:</strong> {city}</p>
      </div>
    </div>
  );
};

export default Props1;*/
