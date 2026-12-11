import { useState } from 'react';
function TodoApp() {

    const addTodo = () => {
        if (newTodoText.trim() === "") return;
        const newTodo = { id: todos.length + 1, text: newTodoText };
        setTodos(prevTodos => [...prevTodos, newTodo]);
        setNewTodoText("");
    };

    const [todos, setTodos] = useState([{ id: 1, text: "Buy groceries", completed: false }, { id: 2, text: "Walk the dog", completed: false }, { id: 3, text: "Read a book", completed: false }]);
    const [newTodoText, setNewTodoText] = useState(""); 
    const [filterText, setFilterText] = useState("");
    //const todos = ["Buy groceries", "Walk the dog", "Read a book"];
    return (
        <>
        <h1>Todo App</h1>
        <form action="" onSubmit={(e) => { e.preventDefault(); addTodo(); }}>
        <input type="text" placeholder="New Todo" value={newTodoText} onChange={(e) => setNewTodoText(e.target.value)} />
         Filters
        <input type="text" placeholder="Filter Todos" value={filterText} onChange={(e) => setFilterText(e.target.value)} />
        <ul>
            {
            todos.filter(todo => {
                if (filterText === "completed") return todo.completed;
                if (filterText === "active") return !todo.completed;
                return todo.text.toLowerCase().includes(filterText.toLowerCase());
            }).map((todo) => (
                <li key={todo.id}>{todo.text}<button type="button" onClick={() => setTodos(prevTodos => prevTodos.filter(t => t.id !== todo.id))}>Delete</button><input type="checkbox" checked={todo.completed} onChange={() => setTodos(prevTodos => prevTodos.map(t => t.id === todo.id ? { ...t, completed: !t.completed } : t))} /></li>
            ))}
        </ul>
        <button type="button" onClick={() => setFilterText("completed")}>Completed</button>
        <button type="button" onClick={() => setFilterText("active")}>Active</button>
        <button type="button" onClick={() => setFilterText("")}>All</button>
        <button type="submit" disabled={newTodoText.trim() === ""}>Add Todo</button>
        </form>
        </>
    );
}
export default TodoApp; 