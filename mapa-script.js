// Inicializar el mapa centrado en Yumbo, Colombia
const map = L.map('map').setView([3.585, -76.497], 14);

// Agregar capa de mapa base
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 18
}).addTo(map);

// Definir las rutas de recolección
const rutaNorte = [
    [3.595, -76.510],
    [3.598, -76.505],
    [3.600, -76.500],
    [3.602, -76.495],
    [3.605, -76.490],
    [3.608, -76.488],
    [3.610, -76.485],
    [3.608, -76.480],
    [3.605, -76.478]
];

const rutaCentro = [
    [3.588, -76.500],
    [3.590, -76.498],
    [3.592, -76.495],
    [3.590, -76.492],
    [3.588, -76.490],
    [3.586, -76.488],
    [3.584, -76.490],
    [3.582, -76.493],
    [3.584, -76.496]
];

const rutaSur = [
    [3.575, -76.505],
    [3.573, -76.502],
    [3.571, -76.500],
    [3.569, -76.497],
    [3.567, -76.495],
    [3.565, -76.493],
    [3.563, -76.490],
    [3.565, -76.487],
    [3.567, -76.485]
];

const rutaOeste = [
    [3.585, -76.515],
    [3.583, -76.512],
    [3.581, -76.510],
    [3.579, -76.508],
    [3.577, -76.506],
    [3.575, -76.504],
    [3.577, -76.502]
];

// Dibujar las rutas en el mapa
const polylineNorte = L.polyline(rutaNorte, {
    color: '#ef4444',
    weight: 4,
    opacity: 0.8
}).addTo(map);

const polylineCentro = L.polyline(rutaCentro, {
    color: '#3b82f6',
    weight: 4,
    opacity: 0.8
}).addTo(map);

const polylineSur = L.polyline(rutaSur, {
    color: '#10b981',
    weight: 4,
    opacity: 0.8
}).addTo(map);

const polylineOeste = L.polyline(rutaOeste, {
    color: '#f59e0b',
    weight: 4,
    opacity: 0.8
}).addTo(map);

// Agregar popups a las rutas
polylineNorte.bindPopup('<strong>🔴 Ruta Norte - Industrial</strong><br>Distancia: 9.2 km<br>Puntos: 38');
polylineCentro.bindPopup('<strong>🔵 Ruta Centro - Comercial</strong><br>Distancia: 7.8 km<br>Puntos: 45');
polylineSur.bindPopup('<strong>🟢 Ruta Sur - Residencial</strong><br>Distancia: 8.5 km<br>Puntos: 42');
polylineOeste.bindPopup('<strong>🟠 Ruta Oeste - Mixta</strong><br>Distancia: 6.5 km<br>Puntos: 31');

// Agregar marcadores de vehículos en tiempo real
const iconoVehiculo = L.icon({
    iconUrl: 'data:image/svg+xml;base64,' + btoa(`
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
            <rect x="1" y="3" width="15" height="13" rx="2" fill="#10b981"/>
            <path d="M16 8h5l3 3v5h-2.5" stroke="#10b981" fill="none"/>
            <circle cx="5.5" cy="18.5" r="2.5" fill="#1f2937"/>
            <circle cx="18.5" cy="18.5" r="2.5" fill="#1f2937"/>
        </svg>
    `),
    iconSize: [32, 32],
    iconAnchor: [16, 16]
});

L.marker([3.600, -76.495], { icon: iconoVehiculo })
    .addTo(map)
    .bindPopup('<strong>Vehículo 1</strong><br>Ruta Norte<br>Progreso: 45%');

L.marker([3.590, -76.492], { icon: iconoVehiculo })
    .addTo(map)
    .bindPopup('<strong>Vehículo 2</strong><br>Ruta Centro<br>Progreso: 68%');

L.marker([3.569, -76.495], { icon: iconoVehiculo })
    .addTo(map)
    .bindPopup('<strong>Vehículo 3</strong><br>Ruta Sur<br>Progreso: 52%');

L.marker([3.579, -76.508], { icon: iconoVehiculo })
    .addTo(map)
    .bindPopup('<strong>Vehículo 4</strong><br>Ruta Oeste<br>Progreso: 73%');

// Agregar puntos de acumulación crítica
const iconoAlerta = L.divIcon({
    className: 'custom-div-icon',
    html: "<div style='background-color:#ef4444;width:16px;height:16px;border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);'></div>",
    iconSize: [16, 16],
    iconAnchor: [8, 8]
});

L.marker([3.592, -76.503], { icon: iconoAlerta })
    .addTo(map)
    .bindPopup('<strong>⚠️ Punto crítico</strong><br>Acumulación alta de residuos');

L.marker([3.575, -76.498], { icon: iconoAlerta })
    .addTo(map)
    .bindPopup('<strong>⚠️ Punto crítico</strong><br>Requiere atención prioritaria');

// Gráfico de recolección por zona
const ctx1 = document.getElementById('recoleccionChart').getContext('2d');
const recoleccionChart = new Chart(ctx1, {
    type: 'bar',
    data: {
        labels: ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4'],
        datasets: [
            {
                label: 'Zona Norte (Industrial)',
                data: [11.2, 10.8, 12.5, 11.0],
                backgroundColor: 'rgba(239, 68, 68, 0.8)',
                borderColor: 'rgba(239, 68, 68, 1)',
                borderWidth: 2
            },
            {
                label: 'Zona Centro (Comercial)',
                data: [13.5, 14.2, 12.8, 13.9],
                backgroundColor: 'rgba(59, 130, 246, 0.8)',
                borderColor: 'rgba(59, 130, 246, 1)',
                borderWidth: 2
            },
            {
                label: 'Zona Sur (Residencial)',
                data: [6.8, 7.2, 6.5, 7.0],
                backgroundColor: 'rgba(16, 185, 129, 0.8)',
                borderColor: 'rgba(16, 185, 129, 1)',
                borderWidth: 2
            },
            {
                label: 'Zona Oeste (Mixta)',
                data: [3.5, 4.0, 3.8, 3.6],
                backgroundColor: 'rgba(245, 158, 11, 0.8)',
                borderColor: 'rgba(245, 158, 11, 1)',
                borderWidth: 2
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    font: {
                        size: 13,
                        family: 'Inter'
                    }
                }
            },
            title: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Toneladas',
                    font: {
                        size: 14,
                        family: 'Inter',
                        weight: 600
                    }
                },
                ticks: {
                    font: {
                        size: 12
                    }
                }
            },
            x: {
                ticks: {
                    font: {
                        size: 12
                    }
                }
            }
        }
    }
});

// Gráfico de tipo de residuo
const ctx2 = document.getElementById('tipoResiduoChart').getContext('2d');
const tipoResiduoChart = new Chart(ctx2, {
    type: 'doughnut',
    data: {
        labels: ['Orgánicos', 'Reciclables', 'No aprovechables', 'Peligrosos'],
        datasets: [{
            data: [45, 30, 22, 3],
            backgroundColor: [
                'rgba(16, 185, 129, 0.8)',
                'rgba(59, 130, 246, 0.8)',
                'rgba(156, 163, 175, 0.8)',
                'rgba(239, 68, 68, 0.8)'
            ],
            borderColor: [
                'rgba(16, 185, 129, 1)',
                'rgba(59, 130, 246, 1)',
                'rgba(156, 163, 175, 1)',
                'rgba(239, 68, 68, 1)'
            ],
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                position: 'right',
                labels: {
                    font: {
                        size: 13,
                        family: 'Inter'
                    },
                    padding: 15
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.label + ': ' + context.parsed + '%';
                    }
                }
            }
        }
    }
});

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});