import { useState } from 'react';
import Button from '../../ui/Button';
import { useDispatch } from 'react-redux';
import { updateName } from './userSlice';

function CreateUser() {
  const [username, setUsername] = useState('');
  const dispatch = useDispatch();
  
  

  function handleSubmit(e) {
    e.preventDefault();
    if (username === '') return;
    // Dispatch the action to update the username in the Redux store
    dispatch(updateName(username));
  }

  return (
    <form onSubmit={handleSubmit}>
      <p className='mb-4 text-sm text-stone-600 md:text-base'>👋 Welcome! Please start by telling us your name:</p>

      <input
        type="tex
        t"
        placeholder="Your full name"
        value={username}
        onChange={(e) =>setUsername(e.target.value)}
        className='w-full max-w-xs px-4 py-2 border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent mb-8'
      />

      {username !== '' && (
        <div>
          <Button type = "primary" >Start ordering</Button>
        </div>
      )}
    </form>
  );
}

export default CreateUser;
