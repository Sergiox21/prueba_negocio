/* Objeto pedido */
const pedido = {
  menu: "",
  detalleMenu: "",
  cremas: [],
  opciones: [],   // acompañamientos (ej. cebolla china, canchita)
  bebida: "",
  frio: "",
  pago: "",
  nombre: "",
  direccion: "",
  telefono: "",
  mollejitaOtro: ""
};

/* Helper para mostrar/ocultar steps */
function showStep(id) {
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

/* Construir opciones dinámicas para step2 */
function buildStep2Options(menu) {
  const container = document.getElementById('options-container');
  container.innerHTML = ''; // limpio

  if (menu === 'Broaster') {
    document.getElementById('step2-title').innerText = 'Elige tu pieza de Broaster';
    container.innerHTML = `
      <label><input type="radio" name="detalleMenu" value="Pecho"> <img src="images/broaster_pecho.jpg" alt="Pecho"><p>Pecho</p></label>
      <label><input type="radio" name="detalleMenu" value="Pierna"> <img src="images/broaster_pierna.jpg" alt="Pierna"><p>Pierna</p></label>
      <label><input type="radio" name="detalleMenu" value="Alita"> <img src="images/broaster_alita.jpg" alt="Alita"><p>Alita</p></label>
      <label><input type="radio" name="detalleMenu" value="Encuentro"> <img src="images/broaster_encuentro.jpg" alt="Encuentro"><p>Encuentro</p></label>
    `;
  } else if (menu === 'Hamburguesa') {
    document.getElementById('step2-title').innerText = 'Elige tu tipo de Hamburguesa';
    container.innerHTML = `
      <label><input type="radio" name="detalleMenu" value="Clásica"> <img src="images/hamburguesa_clasica.jpg" alt="Clásica"><p>Clásica</p></label>
      <label><input type="radio" name="detalleMenu" value="Royal"> <img src="images/hamburguesa_royal.jpg" alt="Royal"><p>Royal</p></label>
    `;
  } else if (menu === 'Salchipapa') {
    document.getElementById('step2-title').innerText = 'Elige tus cremas / acompañamientos para Salchipapa';
    container.innerHTML = `
      <label><input type="checkbox" name="cremas" value="Mayonesa"> <img src="images/crema_mayonesa.jpg" alt="Mayonesa"><p>Mayonesa</p></label>
      <label><input type="checkbox" name="cremas" value="Ají"> <img src="images/crema_aji.jpg" alt="Ají"><p>Ají</p></label>
      <label><input type="checkbox" name="cremas" value="Ketchup"> <img src="images/crema_ketchup.jpg" alt="Ketchup"><p>Ketchup</p></label>
      <label><input type="checkbox" name="cremas" value="Mostaza"> <img src="images/crema_mostaza.jpg" alt="Mostaza"><p>Mostaza</p></label>
    `;
  } else if (menu === 'Mollejita') {
    document.getElementById('step2-title').innerText = '¿Quieres alguna crema? (si deseas escribe abajo)';
    container.innerHTML = `
      <label><input type="checkbox" id="mollejita-otros-cb" name="cremas" value="Otros"> <img src="images/crema_otros.jpg" alt="Otros"><p>Otros</p></label>
      <input type="text" id="mollejita-otro" placeholder="Escribe otra crema (opcional)" class="hidden">
      <label><input type="checkbox" name="cremas" value="Mayonesa"> <img src="images/crema_mayonesa.jpg" alt="Mayonesa"><p>Mayonesa</p></label>
      <label><input type="checkbox" name="cremas" value="Ají"> <img src="images/crema_aji.jpg" alt="Ají"><p>Ají</p></label>
    `;

    // agregar listener para mostrar campo texto cuando marquen 'Otros'
    setTimeout(() => {
      const cb = document.getElementById('mollejita-otros-cb');
      const input = document.getElementById('mollejita-otro');
      if (cb && input) {
        cb.addEventListener('change', () => {
          if (cb.checked) input.classList.remove('hidden');
          else input.classList.add('hidden');
        });
      }
    }, 0);
  } else if (menu === 'Pollo a la Plancha') {
    document.getElementById('step2-title').innerText = 'Pollo a la plancha - Sin opciones adicionales';
    container.innerHTML = `<p>No hay cremas disponibles para este plato.</p>`;
  } else if (menu === 'Caldo de Gallina') {
    document.getElementById('step2-title').innerText = 'Elige tus acompañamientos para el Caldo de Gallina';
    container.innerHTML = `
      <label><input type="checkbox" name="opciones" value="Cebolla China"> <img src="images/caldo_cebollachina.jpg" alt="Cebolla China"><p>Cebolla China</p></label>
      <label><input type="checkbox" name="opciones" value="Canchita"> <img src="images/caldo_canchita.jpg" alt="Canchita"><p>Canchita</p></label>
    `;
  } else {
    document.getElementById('step2-title').innerText = 'Sin opciones adicionales';
    container.innerHTML = 'Sin opciones adicionales';
  }
}

/* Construir cremas en step2-cremas según el menu/detalle */
function buildStep2Cremas(menu) {
  const container = document.getElementById('cremas-container');
  container.innerHTML = '';

  if (menu === 'Mollejita') {
    container.innerHTML = `
      <label><input type="checkbox" id="mollejita-otros-cb-2" name="cremas" value="Otros"> <p>Otros</p></label>
      <input type="text" id="mollejita-otro" placeholder="Escribe otra crema (opcional)" class="hidden">
      <label><input type="checkbox" name="cremas" value="Mayonesa"> <img src="images/crema_mayonesa.jpg" alt="Mayonesa"><p>Mayonesa</p></label>
      <label><input type="checkbox" name="cremas" value="Ají"> <img src="images/crema_aji.jpg" alt="Ají"><p>Ají</p></label>
    `;

    setTimeout(() => {
      const cb = document.getElementById('mollejita-otros-cb-2');
      const input = document.getElementById('mollejita-otro');
      if (cb && input) {
        cb.addEventListener('change', () => {
          if (cb.checked) input.classList.remove('hidden');
          else input.classList.add('hidden');
        });
      }
    }, 0);

    return;
  }

  // Para Broaster, Hamburguesa y Salchipapa: cremas comunes (Mollejita no cae aquí)
  container.innerHTML = `
    <label><input type="checkbox" name="cremas" value="Mayonesa"> <img src="images/crema_mayonesa.jpg" alt="Mayonesa"><p>Mayonesa</p></label>
    <label><input type="checkbox" name="cremas" value="Ají"> <img src="images/crema_aji.jpg" alt="Ají"><p>Ají</p></label>
    <label><input type="checkbox" name="cremas" value="Ketchup"> <img src="images/crema_ketchup.jpg" alt="Ketchup"><p>Ketchup</p></label>
    <label><input type="checkbox" name="cremas" value="Mostaza"> <img src="images/crema_mostaza.jpg" alt="Mostaza"><p>Mostaza</p></label>
  `;
}

/* Siguiente en Step1 (menu principal) */
document.getElementById('btn-step1-next').addEventListener('click', () => {
  const selected = document.querySelector('input[name="menu"]:checked');
  if (!selected) {
    alert('Por favor selecciona un menú antes de continuar.');
    return;
  }
  pedido.menu = selected.value;
  pedido.detalleMenu = "";
  pedido.cremas = [];
  pedido.opciones = [];
  pedido.mollejitaOtro = "";

  buildStep2Options(pedido.menu);
  showStep('step2');
});

/* Step2 botones */
document.getElementById('btn-step2-prev').addEventListener('click', () => {
  showStep('step1');
});

document.getElementById('btn-step2-next').addEventListener('click', () => {
  // Si menu tiene detalle (Broaster/Hamburguesa) debemos seleccionar detalle y luego ir a cremas
  if (pedido.menu === 'Broaster' || pedido.menu === 'Hamburguesa') {
    const detalle = document.querySelector('input[name="detalleMenu"]:checked');
    if (!detalle) {
      alert(`Por favor selecciona una opción de ${pedido.menu}.`);
      return;
    }
    pedido.detalleMenu = detalle.value;
    // Construimos cremas según el menú y mostramos el paso de cremas
    buildStep2Cremas(pedido.menu);
    showStep('step2-cremas');
    return;
  }

  // Si menu es Salchipapa o Mollejita -> en options-container pusimos checkboxes name="cremas"
  if (pedido.menu === 'Salchipapa' || pedido.menu === 'Mollejita') {
    const cremasSeleccionadas = Array.from(document.querySelectorAll('#options-container input[name="cremas"]:checked')).map(i => i.value);
    pedido.cremas = cremasSeleccionadas;

    // si mollejita, recuperar el texto del campo (opcional)
    const mollejitaTexto = document.getElementById('mollejita-otro')?.value.trim() || "";
    pedido.mollejitaOtro = mollejitaTexto;

    showStep('step3');
    return;
  }

  // Si menu es Pollo a la Plancha -> no hay cremas ni acompañamientos
  if (pedido.menu === 'Pollo a la Plancha') {
    pedido.cremas = [];
    pedido.opciones = [];
    showStep('step3');
    return;
  }

  // Si menu es Caldo de Gallina -> recoger opciones (acomp) y seguir (no cremas)
  if (pedido.menu === 'Caldo de Gallina') {
    const opciones = Array.from(document.querySelectorAll('#options-container input[name="opciones"]:checked')).map(i => i.value);
    pedido.opciones = opciones;
    showStep('step3');
    return;
  }

  // Default
  showStep('step3');
});

/* Cremas: prev y next */
document.getElementById('btn-cremas-prev').addEventListener('click', () => {
  // volver al step2 para cambiar detalle
  showStep('step2');
});

document.getElementById('btn-cremas-next').addEventListener('click', () => {
  // recoger cremas seleccionadas desde el contenedor de cremas
  const cremasSeleccionadas = Array.from(document.querySelectorAll('#cremas-container input[name="cremas"]:checked')).map(i => i.value);
  pedido.cremas = cremasSeleccionadas;

  // si en cremas hay "Otros" y existe el input 'mollejita-otro', tomar su valor (opcional)
  const mollejitaTexto = document.getElementById('mollejita-otro')?.value.trim() || "";
  if (pedido.menu === 'Mollejita') pedido.mollejitaOtro = mollejitaTexto;

  showStep('step3');
});

/* Step3: bebida */
document.getElementById('btn-step3-prev').addEventListener('click', () => {
  // decidir a qué step volver: si venimos de cremas (Broaster/Hamburguesa) volver a cremas
  if (pedido.menu === 'Broaster' || pedido.menu === 'Hamburguesa') {
    showStep('step2-cremas');
  } else {
    showStep('step2');
  }
});

document.getElementById('btn-step3-next').addEventListener('click', () => {
  const bebida = document.querySelector('input[name="bebida"]:checked');
  const frio = document.querySelector('input[name="frio"]:checked');

  if (bebida) {
    pedido.bebida = bebida.value;
    // si eligió bebida, frio es obligatorio
    if (!frio) {
      alert('Por favor selecciona si deseas la bebida Helada o Sin Helar.');
      return;
    }
    pedido.frio = frio.value;
  } else {
    // no eligió bebida
    pedido.bebida = "";
    pedido.frio = "";
  }

  showStep('step4');
});

/* Step4 prev y next */
document.getElementById('btn-step4-prev').addEventListener('click', () => {
  showStep('step3');
});

document.getElementById('btn-step4-next').addEventListener('click', () => {
  const nombreVal = document.getElementById('nombre').value.trim();
  const direccionVal = document.getElementById('direccion').value.trim();
  const telefonoVal = document.getElementById('telefono').value.trim();

  if (!nombreVal || !direccionVal || !telefonoVal) {
    alert('Por favor completa tus datos (nombre, dirección, teléfono).');
    return;
  }

  pedido.nombre = nombreVal;
  pedido.direccion = direccionVal;
  pedido.telefono = telefonoVal;

  showStep('step5');
});

/* Step5 prev y finalizar */
document.getElementById('btn-step5-prev').addEventListener('click', () => {
  showStep('step4');
});

document.getElementById('btn-finalizar').addEventListener('click', finalizarPedido);

/* Mostrar la sección de "frio" cuando seleccionan bebida */
document.querySelectorAll('input[name="bebida"]').forEach(i => {
  i.addEventListener('change', () => {
    document.getElementById('frio-opcion').classList.remove('hidden');
    // limpiar selección de frio si cambiaron bebida
    const frios = document.querySelectorAll('input[name="frio"]');
    frios.forEach(f => f.checked = false);
  });
});

/* Mostrar/ocultar campo 'otro' en Mollejita si existe (por si alguien llegó directamente a step2-cremas) */
function attachMollejitaOtrosListeners() {
  const cb1 = document.getElementById('mollejita-otros-cb');
  const cb2 = document.getElementById('mollejita-otros-cb-2');
  const input = document.getElementById('mollejita-otro');
  if (cb1 && input) {
    cb1.addEventListener('change', () => {
      if (cb1.checked) input.classList.remove('hidden');
      else input.classList.add('hidden');
    });
  }
  if (cb2 && input) {
    cb2.addEventListener('change', () => {
      if (cb2.checked) input.classList.remove('hidden');
      else input.classList.add('hidden');
    });
  }
}
setTimeout(attachMollejitaOtrosListeners, 0);

/* Mostrar QR solo si se selecciona Yape */
document.querySelectorAll('input[name="pago"]').forEach(pago => {
  pago.addEventListener('change', () => {
    const qr = document.getElementById('qr-container');
    if (pago.value === "Yape" && pago.checked) {
      qr.classList.remove('hidden');
    } else {
      qr.classList.add('hidden');
    }
  });
});

/* Finalizar y abrir WhatsApp */
function finalizarPedido() {
  // Asegurarnos de tener datos obligatorios
  if (!pedido.nombre || !pedido.direccion || !pedido.telefono) {
    alert('Faltan datos de contacto. Regresa al paso anterior para completarlos.');
    showStep('step4');
    return;
  }

  // Recolectar cremas/opciones actuales por si hubo cambios directos en DOM
  const cremasFromCremasContainer = Array.from(document.querySelectorAll('#cremas-container input[name="cremas"]:checked')).map(i => i.value);
  const cremasFromOptions = Array.from(document.querySelectorAll('#options-container input[name="cremas"]:checked')).map(i => i.value);
  // Unir y deduplicar
  pedido.cremas = Array.from(new Set([...pedido.cremas, ...cremasFromCremasContainer, ...cremasFromOptions]));

  // mollejita otro si existe
  const mollejitaTexto = document.getElementById('mollejita-otro')?.value.trim() || pedido.mollejitaOtro || "";
  pedido.mollejitaOtro = mollejitaTexto;

  // opciones (acomp) (caldo de gallina)
  const opcionesFromOptions = Array.from(document.querySelectorAll('#options-container input[name="opciones"]:checked')).map(i => i.value);
  pedido.opciones = Array.from(new Set([...pedido.opciones, ...opcionesFromOptions]));

  // pago
  const pagoSel = document.querySelector('input[name="pago"]:checked');
  if (!pagoSel) {
    alert('Por favor selecciona un método de pago.');
    showStep('step5');
    return;
  }
  pedido.pago = pagoSel.value;

  // Construir mensaje para WhatsApp (codificado)
  let mensaje = `📢 *Nuevo Pedido - La Esquina del Sabor*%0A`;
  mensaje += `👤 Nombre: ${encodeURIComponent(pedido.nombre)}%0A`;
  mensaje += `📍 Dirección: ${encodeURIComponent(pedido.direccion)}%0A`;
  mensaje += `📞 Teléfono: ${encodeURIComponent(pedido.telefono)}%0A%0A`;

  mensaje += `🍽️ *Producto:* %0A- ${encodeURIComponent(pedido.menu)}`;
  if (pedido.detalleMenu) mensaje += ` - ${encodeURIComponent(pedido.detalleMenu)}`;
  mensaje += `%0A%0A`;

  if (pedido.cremas.length > 0) {
    mensaje += `🥫 *Cremas:*%0A`;
    pedido.cremas.forEach(c => {
      // si es "Otros" y hay texto para mollejita, mostrar texto
      if (c === 'Otros' && pedido.mollejitaOtro) {
        mensaje += `- ${encodeURIComponent(pedido.mollejitaOtro)}%0A`;
      } else {
        mensaje += `- ${encodeURIComponent(c)}%0A`;
      }
    });
    mensaje += `%0A`;
  }

  if (pedido.opciones.length > 0) {
    mensaje += `🔸 *Acompañamientos:*%0A`;
    pedido.opciones.forEach(o => mensaje += `- ${encodeURIComponent(o)}%0A`);
    mensaje += `%0A`;
  }

  if (pedido.bebida) {
    mensaje += `🥤 *Bebida:* %0A- ${encodeURIComponent(pedido.bebida)}`;
    if (pedido.frio) mensaje += ` - ${encodeURIComponent(pedido.frio)}`;
    mensaje += `%0A%0A`;
  }

  mensaje += `💳 *Pago por ${encodeURIComponent(pedido.pago)}*%0A`;

  const TELEF_WHATS = '51933642183';
  const url = `https://wa.me/${TELEF_WHATS}?text=${mensaje}`;
  window.open(url, '_blank');
}
