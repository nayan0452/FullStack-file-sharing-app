import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:4000'); // Adjust the URL as needed

const Editor: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
    const [content, setContent] = useState('');
    const socket = io('http://localhost:5000');

    useEffect(() => {
        socket.on('connect', () => {
            console.log('Connected to server');
        });

        socket.on('documentUpdate', (data) => {
            setContent(data);
        });

        return () => {
            socket.off('connect');
            socket.off('documentUpdate');
        };
    }, [socket]);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newContent = e.target.value;
        setContent(newContent);
        socket.emit('documentUpdate', newContent);
    };

    return (
        <div>
            <button onClick={onLogout}>Logout</button>
            <textarea
                value={content}
                onChange={handleChange}
                rows={20}
                cols={80}
            />
        </div>
    );
};

export default Editor;