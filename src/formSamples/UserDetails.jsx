import {useState} from 'react'

export const UserDetails = () => {
   const [user,setUser]=useState({name:"hari",age:20});

//      const changeName=(e)=>
//      {
//  const newStateObject={...user};
//  newStateObject.name=e.target.value;
//  setUser(newStateObject);
// setUser((oldState)=>{
//     return {...oldState,name:e.target.value};
// })
//      }
//      const changeAge=(e)=>
//      {
//       const newStateObject={...user}
//       newStateObject.age=e.target.value;
//       setUser(newStateObject);

//       }
function changeHandler(e){

    setUser({...user,[e.target.name]:e.target.value})
}

return (
    <>
    <h2>
        {user.name},{user.age}
    </h2>
    
    <form action="">
        <input type="text" placeholder='Enter UserName' name="name" onChange={changeHandler}/>
         <input type="text" placeholder='Enter Age' name="age" onChange={changeHandler}/>
    </form>
    </>

)
}
