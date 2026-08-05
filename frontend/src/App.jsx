import React from 'react';
import { useCookies } from 'react-cookie';
import { DndContext } from "@dnd-kit/core";

// Components
import Board from './components/Board';
import { LoginOrSignup } from './components/LoginRegister';

const url = import.meta.env.VITE_API_URL

function App() {
  const [cookies, setCookie, removeCookie] = useCookies(['loginStatus'])
  const hasCookie = cookies.loginStatus !== undefined;

  React.useEffect(() => {
    console.log(cookies)

  }, [cookies])

  const logoutasync = async (event) =>{
    fetch(`${url}/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      credentials: 'include'
    }

    )
  }

  return (
    <div className="h-screen bg-indigo-200 max-h-full">
      {hasCookie ? (
        <Board logout={logoutasync} />
      ) : (
        <LoginOrSignup />
      )}
    </div>
  );
};

export default App;