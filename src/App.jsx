import './assets/css/style.css';
import {useEffect} from 'react'
import Header from './components/Layout/Header';
import AddTodo from './components/AddTodo';
import Stats from './components/Stats';
import Todos from './components/Todos';
import RemoveAllTodos from './components/RemoveAllTodos';
import Footer from './components/Layout/Footer';
import { TodoProvider } from "./context/TodoContext";
import { TotalProvider } from "./context/TotalContext";

function App() {

   useEffect(() => {
    document.title = "Simple Todo App";
  }, []);

  return (
    <TotalProvider>
    <TodoProvider>
    <div className="app-wrapper">
      <div className="container">
        <Header />
        <div className="app-container">
      
          <div className="app-header">
            <AddTodo />
          </div>
          <div className="app-content">
            <Stats/>
            <div className="todos-container">
              <Todos/>
              <RemoveAllTodos/>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
        </TodoProvider>
    </TotalProvider>
  );
}

export default App;
