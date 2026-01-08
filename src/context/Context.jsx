import { createContext, useState } from 'react'

export const Context = createContext();

const ContextProvider = ({children}) => {

    const [toggleSidebar, setToggleSidebar] = useState(false);

  return (
    <Context.Provider value={{toggleSidebar, setToggleSidebar}}>
        {children}
    </Context.Provider>
  )
}

export default ContextProvider