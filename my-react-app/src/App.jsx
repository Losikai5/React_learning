import { useState, useEffect } from 'react';

function App() {
    const [name, setName] = useState('');
    const [count, setCount] = useState(0);

    // useEffect 1 — watch name, log it
    useEffect(() => {
        console.log(name);
    }, [name]);

    // useEffect 2 — watch count, update page title
    useEffect(() => {
        document.title = `Count: ${count}`;
    }, [count]);

    return (
        <div>
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="type your name"
            />

            <button onClick={() => setCount(prev => prev + 1)}>
                Count: {count}
            </button>
        </div>
    );
}

export default App;