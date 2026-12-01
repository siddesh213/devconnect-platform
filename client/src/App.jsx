
import './App.css';
import BrandSection from './BrandSection.jsx';
import RegisterForm from './RegisterForm.jsx';

function App() {
  return (
    <main className="auth-container">
      <BrandSection />

      <RegisterForm
        heading="Create your account"
        subtitle="Start your journey with DevConnect"
      />
    </main>
  );
}

export default App;
