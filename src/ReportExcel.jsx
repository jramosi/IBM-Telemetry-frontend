import { useState } from 'react';

const BACKEND_URL = 'https://ibm-telemtry-backend.onrender.com';

const ReporteExcel = () => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [device, setDevice] = useState('TODOS');
    const [loading, setLoading] = useState(false);

    const handleDownload = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Construir parámetros de consulta
            const params = new URLSearchParams();
            if (startDate) params.append('startDate', startDate);
            if (endDate) params.append('endDate', endDate);
            if (device !== 'TODOS') params.append('device', device);

            const url = `${BACKEND_URL}/api/telemetry/export?${params.toString()}`;
            const response = await fetch(url);

            if (!response.ok) throw new Error('Error al generar el archivo Excel');

            // Convertir la respuesta HTTP a un archivo descargable
            const blob = await response.blob();
            const downloadUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = `Reporte_Telemetria_${new Date().toISOString().slice(0, 10)}.xlsx`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(downloadUrl);

        } catch (error) {
            console.error('Error al descargar el reporte:', error);
            alert('No se pudo descargar el reporte. Verifica las fechas seleccionadas.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.card}>
            <h3 style={styles.title}>📊 Generar Reporte en Excel (.xlsx)</h3>
            <form onSubmit={handleDownload} style={styles.form}>
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Fecha / Hora Inicial:</label>
                    <input
                        type="datetime-local"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        style={styles.input}
                    />
                </div>

                <div style={styles.inputGroup}>
                    <label style={styles.label}>Fecha / Hora Final:</label>
                    <input
                        type="datetime-local"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        style={styles.input}
                    />
                </div>

                <div style={styles.inputGroup}>
                    <label style={styles.label}>Dispositivo:</label>
                    <select
                        value={device}
                        onChange={(e) => setDevice(e.target.value)}
                        style={styles.input}
                    >
                        <option value="TODOS">Todos los Dispositivos</option>
                        <option value="THB-04">THB-04</option>
                        <option value="THB-05">THB-05</option>
                    </select>
                </div>

                <button type="submit" disabled={loading} style={styles.button}>
                    {loading ? 'Generando Excel...' : '📥 Descargar Excel'}
                </button>
            </form>
        </div>
    );
};

// Estilos sencillos en línea
const styles = {
    card: {
        backgroundColor: '#f8f9fa',
        padding: '18px',
        borderRadius: '8px',
        marginBottom: '20px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
        border: '1px solid #e9ecef'
    },
    title: { margin: '0 0 15px 0', color: '#333', fontSize: '18px' },
    form: { display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'flex-end' },
    inputGroup: { display: 'flex', flexDirection: 'column', gap: '5px' },
    label: { fontSize: '12px', fontWeight: 'bold', color: '#555' },
    input: { padding: '8px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '14px' },
    button: {
        backgroundColor: '#1d6f42', // Verde Excel
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '4px',
        fontWeight: 'bold',
        cursor: 'pointer',
        height: '37px'
    }
};

export default ReporteExcel;