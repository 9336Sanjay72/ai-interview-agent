import React from 'react' ;
import axios from 'axios'
import { Routes ,Route} from 'react-router-dom';
import Home from './pages/Home'
import Auth from './pages/Auth'
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setUserData } from './redux/userSlice';
import InterviewPage from './pages/InterviewPage';
export const serverUrl="http://localhost:3000"

function App(){
  //to set user find by result.data
  const dispatch=useDispatch()
  useEffect(()=>{
    const getUser=async()=>{
      try{
        const result=await axios.get(serverUrl+"/api/user/current-user",{withCredentials:true})
        dispatch(setUserData(result.data.user))
        console.log("this is the result of user",result.data.user);
      }
      catch(err){
        console.log(err);
        dispatch(setUserData(null));
      }
    }
    getUser();
  },[dispatch])

  return (
   <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/auth' element={<Auth/>}/>
      <Route path='/interview' element={<InterviewPage/>}/>
   </Routes>
  )
}

export default App;