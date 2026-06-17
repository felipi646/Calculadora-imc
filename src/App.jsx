import { useState } from "react"
import './App.css';

function App() {
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');

  const imc = peso && altura
  ? Number(peso) / (Number(altura) * Number(altura))
  : 0;

  function obterClassificacao(imc) {
    if (imc < 18.5) {
      return 'Magreza'
    }

    if (imc < 25) {
      return 'Normal'
    }

    if (imc < 30) {
      return 'Sobrepeso'
    }

    if (imc < 40) {
      return 'Obesidade'
    }

    return 'Obesidade Grave'
  }

  return (
  <>
  <div className="container">
    <div className="card">


    <h1>Calculadora de IMC</h1>
  
    <input
    type="number"
    placeholder="Digite sua altura (cm)"
    value={altura}
    onChange={(e) => setAltura(e.target.value)}
    />
  
    <input
    type="number"
    placeholder="Digite seu peso (kg)"
    value={peso}
    onChange={(e) => setPeso(e.target.value)}
    />

    {peso && altura && (
      <div className="resultado">
        <h2>Resultado</h2>
        <p>IMC: {imc.toFixed(2)}</p>
        <p>
          Classificação: {obterClassificacao(imc)}
        </p>
      </div>
    )}
    </div>
  </div>
  </>
  );
}


export default App
