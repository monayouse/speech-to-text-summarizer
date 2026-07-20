import React, { createContext, useState } from 'react'

export const AuthContext = createContext()

export default function AuthContextProvider({children}) {

  const [token, settoken] = useState(null)
  const [checkToken, setCheckToken] = useState(null)

  
  return (

    
    <AuthContext.Provider  value={{token, settoken, checkToken, setCheckToken}} >

    {children}
    </AuthContext.Provider>
  )
}
