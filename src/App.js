import logo from './logo.svg';
import './App.css';
import MyForm from './forms/form.jsx';
import { useState } from 'react';
import UserList from './list.jsx';
/*
Please find below the task for coding assignment.  
Create a contact form in React.   --done
Contact form should have following fields – First Name, Last Name, Email, Country, Phone, About. First Name and Last Name and Email should be mandatory for creating a new contact. --done 
Show a listing page of all the contacts in a card view.   --done
User can add a new contact or edit/update an existing contact.   --done
Create an API in NodeJS for CRUD operation on contact.  --done
Store the contact data in MySQL or Mongo database.  --done
The contact form should have proper validation and the API should also have proper validation.  --done
The form component must be reusable.  
  
Note:   
Use React version 17+  
Use only functional components  
Use NodeJS version 16+  
Use Hapi and Express for backend API  
 

*/
function App() {

  const [isContactFormVisible, setIsContactFormVisible] = useState(true);

  return (<div>
    <header>
      <ul>
        <a onClick={()=>setIsContactFormVisible(true)}>Add a new contact |</a>
        <a onClick={()=>setIsContactFormVisible(false)}> User list</a>
      </ul>
    </header>
    {isContactFormVisible && <MyForm />}
    {!isContactFormVisible && <UserList/>}
  </div>
  );
}

export default App;
