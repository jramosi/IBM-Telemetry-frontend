import { useEffect, useState } from 'react';
import io from 'socket.io-client';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const MAX_POINTS = 360;
const BACKEND_URL = 'https://ibm-telemtry-backend.onrender.com';

const Grafico = ({
    campo = 'temp_c',
    dispositivo = 'THB-04',
    titulo = 'Temperatura',
    unidad = '°C',
    minY = 0,
    maxY = 50,
    color = '#ff6384' // Acepta cualquier formato de color CSS (hex, rgb, etc.)
}) => {
    const [status, setStatus] = useState('Conectando...');
    const [chartData, setChartData] = useState({
        labels: [],
        values: [],
    });

    useEffect(() => {
        const socket = io(BACKEND_URL);

        socket.on('connect', () => setStatus('Recibiendo Datos'));

        socket.on('telemetry', (data) => {
            if (data.device === dispositivo) {
                const timeLabel = new Date(data.ts * 1000 || Date.now()).toLocaleTimeString();

                // 1. Convertir a número por seguridad
                let valorDinamico = Number(data[campo]);
                console.log("-------------------------------------------------------");
                console.log(`${titulo}:__${valorDinamico}_${unidad}__hora:${timeLabel}`);

                // 2. CORRECCIÓN CLAVE: Si es presión y viene en Pa (ej. 101325), convertir a hPa (1013.25)
                if (campo === 'pres_hpa' && valorDinamico > 2000) {
                    valorDinamico = valorDinamico / 100;
                }

                setChartData(prevData => ({
                    labels: [...prevData.labels, timeLabel].slice(-MAX_POINTS),
                    values: [...prevData.values, valorDinamico].slice(-MAX_POINTS),
                }));
            }
        });

        socket.on('disconnect', () => setStatus('Desconectado'));
        socket.on('connect_error', () => setStatus('Error de Conexión'));

        return () => {
            socket.disconnect();
        };
    }, [campo, dispositivo]);

    // Configuración limpia sin manipulación compleja de strings de color
    const data = {
        labels: chartData.labels,
        datasets: [
            {
                label: `${titulo} (${unidad}) - Estado: ${status}`,
                data: chartData.values,
                borderColor: color,
                backgroundColor: color,
                borderWidth: 2,
                tension: 0.2,
                pointRadius: 1, // Leve punto visible para mayor claridad
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                title: {
                    display: true,
                    text: `${titulo} (${unidad})`
                },
                min: minY,
                max: maxY,
            },
            x: {
                title: { display: true, text: 'Hora' },
                ticks: { maxTicksLimit: 15 }
            }
        }
    };

    return (
        <div style={{ height: '250px', width: '100%' }}>
            <Line options={options} data={data} />
        </div>
    );
};

export default Grafico;