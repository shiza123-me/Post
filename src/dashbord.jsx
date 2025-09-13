
import React ,{ useState } from 'react'
import Props1 from './props1.jsx';
const Dashbord = () => {
    const [count, setCount] = useState(0);

  return (
    <>
<Props1
        title="Subscribe"
        count={count}
        onIncrement={() => setCount(count + 1)}
        onDecrement={() => setCount(count - 1)}
        onReset={() => setCount(0)}
        
      />
    </>
  )
}
export default Dashbord