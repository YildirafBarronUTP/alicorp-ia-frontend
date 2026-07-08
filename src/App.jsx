import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Map, 
  History, 
  Truck, 
  Clock, 
  AlertTriangle, 
  CheckCircle,
  BarChart3,
  LogOut
} from 'lucide-react';

// ==========================================
// COMPONENTE PRINCIPAL (APP)
// ==========================================
export default function App() {
  // Estado para manejar la navegación entre pantallas
  const [paginaActual, setPaginaActual] = useState('dashboard');

  // Función de enrutamiento manual (Switch Case)
  const renderizarPagina = () => {
    switch (paginaActual) {
      case 'dashboard':
        return <DashboardVista cambiarPagina={setPaginaActual} />;
      case 'planificador':
        return <PlanificadorVista />;
      case 'historial':
        return <HistorialVista />;
      default:
        return <DashboardVista cambiarPagina={setPaginaActual} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800">
      {/* BARRA LATERAL (SIDEBAR) */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl">
        <div className="p-6 border-b border-slate-700 flex items-center space-x-3">
          <Truck className="h-8 w-8 text-blue-400" />
          <div>
            <h1 className="text-xl font-bold tracking-wider">SmarTrack</h1>
            <p className="text-xs text-slate-400">Logística Alicorp IA</p>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setPaginaActual('dashboard')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${paginaActual === 'dashboard' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
          >
            <LayoutDashboard className="h-5 w-5" />
            <span>Dashboard</span>
          </button>
          
          <button 
            onClick={() => setPaginaActual('planificador')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${paginaActual === 'planificador' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
          >
            <Map className="h-5 w-5" />
            <span>Planificador IA</span>
          </button>
          
          <button 
            onClick={() => setPaginaActual('historial')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${paginaActual === 'historial' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
          >
            <History className="h-5 w-5" />
            <span>Historial</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-700">
          <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
            <LogOut className="h-5 w-5" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* ÁREA DE CONTENIDO PRINCIPAL */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-800 capitalize">
            {paginaActual === 'planificador' ? 'Planificador Inteligente de Rutas' : paginaActual}
          </h2>
          <div className="flex items-center space-x-4">
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold border border-blue-200">
              AD
            </div>
            <div className="text-sm">
              <p className="font-semibold">Administrador</p>
              <p className="text-slate-500 text-xs">Centro de Control Callao</p>
            </div>
          </div>
        </header>
        
        <div className="p-8">
          {renderizarPagina()}
        </div>
      </main>
    </div>
  );
}

// ==========================================
// VISTA 1: DASHBOARD
// ==========================================
function DashboardVista({ cambiarPagina }) {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Tarjetas de KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-4 bg-blue-50 rounded-lg text-blue-600"><Truck className="h-8 w-8" /></div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Camiones en Ruta</p>
            <p className="text-3xl font-bold text-slate-800">42</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-4 bg-green-50 rounded-lg text-green-600"><Clock className="h-8 w-8" /></div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Deathtimes Evitados Hoy</p>
            <p className="text-3xl font-bold text-slate-800">14.5 hrs</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-4 bg-purple-50 rounded-lg text-purple-600"><BarChart3 className="h-8 w-8" /></div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Precisión del Modelo</p>
            <p className="text-3xl font-bold text-slate-800">94.2%</p>
          </div>
        </div>
      </div>

      {/* Sección Inferior */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Panel de Alertas */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center text-slate-800">
            <AlertTriangle className="h-5 w-5 text-amber-500 mr-2" />
            Alertas Predictivas (Próximas 24h)
          </h3>
          <div className="space-y-3">
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start space-x-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-amber-800 font-medium text-sm">Alta congestión prevista</p>
                <p className="text-amber-700 text-xs mt-1">Mercado Mayorista Santa Anita - Viernes 10:00 AM. Se estiman demoras de {'>'}90 mins. Se sugiere reprogramar rutas.</p>
              </div>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start space-x-3">
              <Clock className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-blue-800 font-medium text-sm">Ventana óptima detectada</p>
                <p className="text-blue-700 text-xs mt-1">Supermercados zona Sur presentan baja saturación hoy entre 14:00 y 16:00 hrs.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-br from-blue-900 to-slate-800 rounded-xl shadow-sm p-8 text-white flex flex-col justify-center items-start">
          <h3 className="text-2xl font-bold mb-2">Nuevo Despacho</h3>
          <p className="text-blue-200 text-sm mb-6 max-w-md">
            Utiliza nuestro modelo de Machine Learning (Random Forest) para predecir los tiempos muertos antes de enviar a la flota a la calle.
          </p>
          <button 
            onClick={() => cambiarPagina('planificador')}
            className="bg-blue-500 hover:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition-colors flex items-center"
          >
            <Map className="h-5 w-5 mr-2" />
            Abrir Planificador IA
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// VISTA 2: PLANIFICADOR (Conexión a Spring Boot)
// ==========================================
function PlanificadorVista() {
  const [cargando, setCargando] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [errorTexto, setErrorTexto] = useState(null);
  
  // Estado del formulario
  const [formData, setFormData] = useState({
    diaSemana: '1',
    horaLlegada: '10',
    toneladasCarga: '5.0',
    tipoCliente: '1',
    indiceCongestion: '0.5'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    setResultado(null);
    setErrorTexto(null);

    // Parsear datos para enviarlos numéricos al backend
    const despachoPayload = {
      diaSemana: parseInt(formData.diaSemana),
      horaLlegada: parseInt(formData.horaLlegada),
      toneladasCarga: parseFloat(formData.toneladasCarga),
      tipoCliente: parseInt(formData.tipoCliente),
      indiceCongestion: parseFloat(formData.indiceCongestion)
    };

    try {
      // LLAMADA AL BACKEND DE SPRING BOOT (PUERTO 8080)
      const response = await fetch('https://backend-ia-alicorp.onrender.com/api/despachos/planificar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(despachoPayload)
      });

      if (!response.ok) throw new Error('Error de conexión con el servidor Spring Boot');
      
      const data = await response.json();
      setResultado(data); // data es el Despacho guardado que devolvió Spring Boot

    } catch (error) {
      console.error(error);
      setErrorTexto("Error: Asegúrate de que el backend (Spring Boot) y la API (Python) estén corriendo.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in slide-in-from-bottom-4 duration-500">
      {/* FORMULARIO DE INGRESO */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 p-6 border-b border-slate-200">
          <h3 className="text-lg font-bold text-slate-800">Parámetros del Despacho</h3>
          <p className="text-sm text-slate-500">Ingresa los datos del viaje para simular la demora.</p>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Día de la Semana</label>
              <select name="diaSemana" value={formData.diaSemana} onChange={handleChange} className="w-full border border-slate-300 rounded-lg p-2.5 bg-slate-50 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm">
                <option value="1">Lunes</option>
                <option value="2">Martes</option>
                <option value="3">Miércoles</option>
                <option value="4">Jueves</option>
                <option value="5">Viernes</option>
                <option value="6">Sábado</option>
                <option value="7">Domingo</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Hora Llegada (0-23)</label>
              <input type="number" name="horaLlegada" min="0" max="23" value={formData.horaLlegada} onChange={handleChange} className="w-full border border-slate-300 rounded-lg p-2.5 bg-slate-50 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm" required />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Carga (Toneladas)</label>
              <input type="number" step="0.1" name="toneladasCarga" value={formData.toneladasCarga} onChange={handleChange} className="w-full border border-slate-300 rounded-lg p-2.5 bg-slate-50 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Cliente</label>
              <select name="tipoCliente" value={formData.tipoCliente} onChange={handleChange} className="w-full border border-slate-300 rounded-lg p-2.5 bg-slate-50 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm">
                <option value="1">Supermercado</option>
                <option value="2">Mercado Mayorista</option>
                <option value="3">Bodega Minorista</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Índice Congestión Histórica (0.1 a 1.0)
            </label>
            <input type="range" name="indiceCongestion" min="0.1" max="1.0" step="0.1" value={formData.indiceCongestion} onChange={handleChange} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
            <div className="text-right text-xs text-slate-500 mt-1 font-medium">Valor: {formData.indiceCongestion}</div>
          </div>

          <div className="pt-4">
            <button 
              type="submit" 
              disabled={cargando}
              className={`w-full py-3 rounded-lg font-bold text-white transition-all shadow-md ${cargando ? 'bg-slate-400 cursor-not-allowed' : 'bg-slate-900 hover:bg-blue-700'}`}
            >
              {cargando ? 'Analizando Modelo IA...' : 'Calcular Deathtime'}
            </button>
          </div>
        </form>
      </div>

      {/* PANEL DE RESULTADOS (IA) */}
      <div className="flex flex-col space-y-6">
        {!resultado && !errorTexto && !cargando && (
          <div className="flex-1 bg-slate-100 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center p-8 text-center">
            <Map className="h-16 w-16 text-slate-300 mb-4" />
            <p className="text-slate-500 font-medium">Ingresa los datos y presiona "Calcular"<br/>para ver la predicción de la IA.</p>
          </div>
        )}

        {cargando && (
          <div className="flex-1 bg-white border border-slate-200 rounded-xl flex flex-col items-center justify-center p-8 shadow-sm">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
            <p className="text-slate-600 font-medium animate-pulse">Consultando a FastAPI y guardando en PostgreSQL...</p>
          </div>
        )}

        {errorTexto && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-xl flex flex-col items-center text-center">
             <AlertTriangle className="h-10 w-10 mb-2 text-red-500" />
             <p className="font-bold">Error de Conexión</p>
             <p className="text-sm mt-1">{errorTexto}</p>
          </div>
        )}

        {resultado && (
          <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className={`p-6 text-white text-center ${resultado.deathtimePredicho > 60 ? 'bg-amber-500' : 'bg-green-500'}`}>
              <h3 className="text-lg font-semibold opacity-90">Tiempo Muerto (Deathtime) Estimado</h3>
              <div className="text-6xl font-black mt-2 tracking-tighter">
                {resultado.deathtimePredicho} <span className="text-2xl font-medium opacity-80 tracking-normal">min</span>
              </div>
            </div>
            
            <div className="p-6">
              <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Recomendación del Sistema</h4>
              <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
                {resultado.deathtimePredicho > 60 ? (
                  <AlertTriangle className="h-6 w-6 text-amber-500 shrink-0" />
                ) : (
                  <CheckCircle className="h-6 w-6 text-green-500 shrink-0" />
                )}
                <div>
                  <p className="text-slate-800 font-medium">{resultado.recomendacionSistema}</p>
                  <p className="text-slate-500 text-xs mt-1">El viaje ha sido registrado exitosamente en la base de datos Neon (ID: {resultado.id}).</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// VISTA 3: HISTORIAL (Consulta a PostgreSQL)
// ==========================================
function HistorialVista() {
  const [historial, setHistorial] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // LLAMADA AL BACKEND PARA OBTENER REGISTROS DE NEON DB
    fetch('https://backend-ia-alicorp.onrender.com/api/despachos/historial')
      .then(res => res.json())
      .then(data => {
        setHistorial(data);
        setCargando(false);
      })
      .catch(err => {
        console.error(err);
        setCargando(false);
      });
  }, []);

  const formatearCliente = (tipo) => {
    switch(tipo) {
      case 1: return <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-md text-xs font-semibold">Supermercado</span>;
      case 2: return <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-md text-xs font-semibold">Mayorista</span>;
      default: return <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-xs font-semibold">Bodega</span>;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden animate-in fade-in">
      <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center bg-slate-50">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Registro de Despachos Evaluados</h3>
          <p className="text-sm text-slate-500">Historial guardado en Neon PostgreSQL.</p>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-bold">ID</th>
              <th className="px-6 py-4 font-bold">Día/Hora</th>
              <th className="px-6 py-4 font-bold">Cliente</th>
              <th className="px-6 py-4 font-bold">Carga (Ton)</th>
              <th className="px-6 py-4 font-bold text-right text-blue-600">Predicción IA</th>
              <th className="px-6 py-4 font-bold">Estado</th>
            </tr>
          </thead>
          <tbody>
            {cargando ? (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                  <div className="flex justify-center items-center space-x-2">
                    <div className="w-5 h-5 border-2 border-slate-300 border-t-blue-500 rounded-full animate-spin"></div>
                    <span>Cargando datos de la base de datos...</span>
                  </div>
                </td>
              </tr>
            ) : historial.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-slate-500">No hay despachos registrados aún. Ve al planificador.</td>
              </tr>
            ) : (
              historial.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">#{item.id}</td>
                  <td className="px-6 py-4 text-slate-600">Día {item.diaSemana} - {item.horaLlegada}:00</td>
                  <td className="px-6 py-4">{formatearCliente(item.tipoCliente)}</td>
                  <td className="px-6 py-4 font-medium">{item.toneladasCarga} t</td>
                  <td className="px-6 py-4 text-right font-bold text-lg text-slate-800">
                    {item.deathtimePredicho} <span className="text-xs font-normal text-slate-500">min</span>
                  </td>
                  <td className="px-6 py-4">
                    {item.deathtimePredicho > 60 ? (
                      <span className="flex items-center text-amber-600 text-xs font-bold"><AlertTriangle className="w-3 h-3 mr-1" /> Riesgo</span>
                    ) : (
                      <span className="flex items-center text-green-600 text-xs font-bold"><CheckCircle className="w-3 h-3 mr-1" /> Óptimo</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}