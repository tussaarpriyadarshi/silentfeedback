"use client"; // This ensures client-side rendering in Next.js
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useToast } from '@/hooks/use-toast';
import { useParams } from 'next/navigation'; // For getting the user ID from the URL

const SendMessagePage = () => {
  const { userid } = useParams(); // Accesses the userid from the dynamic URL
  const [message, setMessage] = useState<string>(''); // User-typed message
  const [selectedMessage, setSelectedMessage] = useState<string>(''); // Selected Groq AI message
  const [groqMessages, setGroqMessages] = useState<string[]>([]); // To store Groq AI generated messages
  const { toast } = useToast(); // For notifications

  useEffect(() => {
    const fetchGroqMessages = async () => {
      try {
        const response = await axios.post('/api/suggest-messages'); // Call your API route
        const groqResponse = response.data.message || '';
        const groqMessagesArray = groqResponse.split('||'); // Split the message into individual questions
        setGroqMessages(groqMessagesArray); // Set the fetched messages in state
      } catch (error) {
        console.error('Error fetching Groq messages:', error);
        toast({
          title: 'Error',
          description: 'Failed to fetch Groq AI messages.',
          variant: 'destructive',
        });
      }
    };

    fetchGroqMessages(); // Fetch Groq messages on component mount
  }, [toast]);

  const handleSelectMessage = (msg: string) => {
    setSelectedMessage(msg); // Sets selected Groq message
    setMessage(msg); // Automatically sets message input with selected Groq message
  };

  const handleSendMessage = async () => {
    try {
      // Make API call to submit the message
      await axios.post(`/api/send-message/${userid}`, {
        message: message || selectedMessage,
      });
      toast({
        title: 'Success',
        description: 'Your message has been sent!',
        variant: 'default',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send the message. Try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="container mx-auto p-4">
      {/* Public Profile Header */}
      <header className="text-center mb-8">
        <a href={`/u/${userid}`} className="text-black-500 font-semibold">
          Public Profile Link
        </a>
        <h2 className="text-xl font-bold mt-2">
          Send Anonymous Message to User @{userid || 'username'} {/* Add fallback for missing username */}
        </h2>
      </header>

      {/* Message Form */}
      <div className="mb-8">
        <textarea
          className="w-full p-3 border rounded"
          placeholder="Write your anonymous message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>
        <button
          className="items-center mt-4 px-4 py-2 bg-black text-white rounded"
          onClick={handleSendMessage}
        >
          Send Message
        </button>
      </div>

      {/* Groq AI Generated Messages */}
      <section>
        <h3 className="text-lg font-semibold">Click on a Groq AI message to select:</h3>
        <ul className="mt-4 space-y-2">
          {groqMessages.length > 0 ? (
            groqMessages.map((msg, index) => (
              <li
                key={index}
                className="p-3 border rounded cursor-pointer hover:bg-gray-100"
                onClick={() => handleSelectMessage(msg)}
              >
                {msg}
              </li>
            ))
          ) : (
            <li>No Groq AI messages available</li> // Display this if messages haven't been fetched
          )}
        </ul>
      </section>
    </div>
  );
};

export default SendMessagePage;
