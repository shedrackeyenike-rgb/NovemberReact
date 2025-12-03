import React, { useState } from 'react'
import Navofjumia from './Navofjumia';
import Bodyofjumia from './Bodyofjumia';

export default function Jumia() {

  const [count, setcount] = useState(0);

  return (
    <div>
      <Navofjumia count={count} />
      <Bodyofjumia count={count} setcount={setcount} />
    </div>
  )
}
