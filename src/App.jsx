import Calculator from './components/Calculator.jsx';

function App() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <h1 className="text-center mb-4">מחשבון פקדון חודשי</h1>
          <Calculator />
        </div>
      </div>
    </div>
  );
}

export default App;
