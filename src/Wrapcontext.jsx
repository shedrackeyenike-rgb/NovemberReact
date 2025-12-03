import React, { createContext, useState } from 'react'
export let Shedrack = createContext()
function Wrapcontext({children}) {
    let theme = useState(true)
  return (
    <Shedrack.Provider value={{theme}}>
        {/* <children/> */}
    </Shedrack.Provider>
  )
}

export default Wrapcontext