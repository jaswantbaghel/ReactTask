import logo from './logo.svg';
import './App.css';
import { Route,Routes } from 'react-router-dom';
import Form from './Components/FormComponent/form';
import List from './Components/ListComponent/list';
import Edit from './Components/EditComponent/Edit';

function App() {
  return (
   <Routes>
    <Route path="/add" element={<Form />} />
    <Route path="/" element={<List />} />
    <Route path="/edit/:index" element={<Edit />} />
   </Routes>
  );
}

export default App;
