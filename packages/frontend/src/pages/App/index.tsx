import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { useState } from 'react';
import './App.css';
import 'leaflet/dist/leaflet.css';
import Map from "./Map";

export default function Index() {
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: 'http://localhost:8080/api/chat',
    }),
  });
  const [input, setInput] = useState('');

  return (
    <div className="container-fluid">
      <div className="row vh-100">
        <div className="col-8 h-100 overflow-auto">
          <Map/>
        </div>

        <div className="col-4 h-100 overflow-auto border-start">
          <div className="col">{messages.map(message => (
            <div key={message.id}>
              {message.role === 'user' ? 'User: ' : 'AI: '}
              {message.parts.map((part, index) =>
                part.type === 'text' ? <span key={index}>{part.text}</span> : null,
              )}
            </div>
          ))}
            <form
              onSubmit={e => {
                e.preventDefault();
                if (input.trim()) {
                  sendMessage({ text: input });
                  setInput('');
                }
              }}
            >
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                disabled={status !== 'ready'}
                placeholder="Say something..."
              />
              <button type="submit" disabled={status !== 'ready'}>
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}