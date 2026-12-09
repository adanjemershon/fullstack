import React from 'react'
import { useState, useEffect } from 'react'

function Display() {
    const [names, setNames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchNames = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/names');
                
                if(!response.ok) throw new Error(`Failed to fetch names`);

                const data = await response.json();

                setNames(data);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchNames();

    }, [])
    
    if (loading) {
        return <h2>Loading names...</h2>;
    }

    if (error) {
        return <h2>Error: {error}</h2>;
    }

  return (
    <div>
        <h1>Lists of Names</h1>
        
        {names.length === 0? (<p>No names found.</p>):(
            names.map((n) => (
                <div key={n._id}>
                    <h3>{n.name}</h3>
                    <p>{n.course}</p>
                </div>
            ))
        )}
    </div>
  )
}

export default Display