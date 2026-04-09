const herramientas = [
    {
        nombre: "Taladro Percutor",
        descripcion: "Ideal para perforar concreto y madera con total libertad de movimiento.",
        voltaje: "18V",
        imagen: "https://images.unsplash.com/photo-1504148455328-497c596d2158?auto=format&fit=crop&q=80&w=400"
    },
    {
        nombre: "Amoladora Angular",
        descripcion: "Corte y desbaste de metales sin depender de un enchufe cercano.",
        voltaje: "20V MAX",
        imagen: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=400"
    },
    {
        nombre: "Sierra Circular",
        descripcion: "Cortes precisos en madera con motores Brushless de alta eficiencia.",
        voltaje: "36V (Dual 18V)",
        imagen: "https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?auto=format&fit=crop&q=80&w=400"
    },
    {
        nombre: "Atornillador de Impacto",
        descripcion: "Perfecto para trabajos de carpintería pesada y estructuras metálicas.",
        voltaje: "12V",
        imagen: "https://images.unsplash.com/photo-1530124564312-6f8149101ffc?auto=format&fit=crop&q=80&w=400"
    }
];

const grid = document.getElementById('herramientas-grid');

function cargarHerramientas() {
    herramientas.forEach(tool => {
        const card = document.createElement('div');
        card.className = 'card';

        card.innerHTML = `
            <img src="${tool.imagen}" alt="${tool.nombre}">
            <div class="card-content">
                <h3>${tool.nombre}</h3>
                <p>${tool.descripcion}</p>
                <p><strong>Potencia:</strong> ${tool.voltaje}</p>
                <button class="btn-info" onclick="alert('Más info sobre ${tool.nombre} próximamente')">Ver detalles</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', cargarHerramientas);
