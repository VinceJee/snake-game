import SnakeGame from './components/SnakeGame';
import AuthForm from './components/AuthForm';
import { useAuth } from './context/AuthContext';

function App() {
  const { currentUser } = useAuth();

  return (
    <div>
      {currentUser ? <SnakeGame /> : <AuthForm />}
    </div>
  )
}

export default App
