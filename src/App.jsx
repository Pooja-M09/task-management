import AppRoutes from './routes/Approutes';
import Navbar from './components/navbar';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <AppRoutes />
    </div>
  );
}

export default App;
