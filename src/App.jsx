import { useState } from 'react';
import Grafico from "./Grafico";
import './App.css'
import ReporteExcel from './ReportExcel';
import { Modal } from './Modal';

const App = () => {
  const [dispositivoSeleccionado, setDispositivoSeleccionado] = useState('THB-04');
  const [active, setActive] = useState(false);
  return (
    <>
      <div className='app-container'>
        <h2>Gráficos de {dispositivoSeleccionado} en Tiempo Real</h2>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          margin: '5px', /* Mismo margen lateral que tienen tus tarjetas blancas */
          gap: '50px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <label htmlFor="dispositivo-select" style={{ marginRight: '10px', fontWeight: 'bold' }}>
              Seleccionar Dispositivo:
            </label>
            <select
              id="dispositivo-select"
              value={dispositivoSeleccionado}
              onChange={(e) => setDispositivoSeleccionado(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '6px', fontSize: '1rem' }}
            >
              <option value="THB-04">THB-04</option>
              <option value="THB-05">THB-05</option>
            </select>
          </div>
          <div>
            <button onClick={() => setActive(true)}>
              Opciones
            </button>
            <Modal isOpen={active} onClose={() => setActive(false)}>
              <ReporteExcel />
            </Modal>
          </div>

        </div>
        <div className='card'>
          <Grafico
            campo="pres_hpa"
            dispositivo={dispositivoSeleccionado}
            titulo="Presión"
            unidad="hPa"
            color="#ff6384"
            minY={0}
            maxY={1000}
          />
        </div>
        <div className='card'>
          <Grafico
            campo="hum_pct"
            dispositivo={dispositivoSeleccionado}
            titulo="Humedad"
            unidad="hPa"
            color="#36ff03"
            minY={0}
            maxY={100}
          />
        </div>
        <div className='card'>
          <Grafico
            campo="temp_c"
            dispositivo={dispositivoSeleccionado}
            titulo="Temperatura"
            unidad="°C"
            color="#130ff8"
            minY={0}
            maxY={100}
          />
        </div>

      </div>
    </>
  );
};
export default App;
