document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.dataset.tab;

        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));

        btn.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// ===== UTILS =====

function setResult(elementId, message, isError = false) {
    const el = document.getElementById(elementId);
    el.textContent = message;
    el.className = 'result-msg' + (isError ? ' error' : '');
}

function renderList(ulId, data) {
    const list = document.getElementById(ulId);
    list.innerHTML = '';

    const items = Array.isArray(data) ? data : [data];

    if (items.length === 0) {
        list.innerHTML = '<li>No hay resultados.</li>';
        return;
    }

    items.forEach(entry => {
        const li = document.createElement('li');
        li.textContent = JSON.stringify(entry);
        list.appendChild(li);
    });
}

// ===== PACIENTES =====

async function createPatient() {
    const data = {
        document: document.getElementById('pat-document').value,
        name:     document.getElementById('pat-name').value,
        phone:    document.getElementById('pat-phone').value,
        email:    document.getElementById('pat-email').value
    };
    try {
        const response = await fetch('/patient', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        if (response.ok) {
            setResult('pat-create-result', `✓ Paciente registrado — ID: ${result.id}, ${result.name}`);
        } else {
            setResult('pat-create-result', `Error: ${result.error}`, true);
        }
    } catch (err) {
        setResult('pat-create-result', 'Error de conexión con el servidor.', true);
    }
}

async function getAllPatients() {
    try {
        const response = await fetch('/patient');
        const data = await response.json();
        renderList('pat-all-result', data);
    } catch (err) {
        document.getElementById('pat-all-result').innerHTML = '<li>Error de conexión.</li>';
    }
}

async function getPatientById() {
    const id = document.getElementById('pat-id').value;
    try {
        const response = await fetch(`/patient/${id}`);
        const data = await response.json();
        if (response.ok) {
            renderList('pat-one-result', data);
        } else {
            document.getElementById('pat-one-result').innerHTML = `<li>${data.error}</li>`;
        }
    } catch (err) {
        document.getElementById('pat-one-result').innerHTML = '<li>Error de conexión.</li>';
    }
}

async function deletePatient() {
    const id = document.getElementById('pat-delete-id').value;
    try {
        const response = await fetch(`/patient/${id}`, { method: 'DELETE' });
        const result = await response.json();
        if (response.ok) {
            setResult('pat-delete-result', `✓ ${result.message}`);
        } else {
            setResult('pat-delete-result', `Error: ${result.error}`, true);
        }
    } catch (err) {
        setResult('pat-delete-result', 'Error de conexión con el servidor.', true);
    }
}

// ===== CITAS =====

async function createAppointment() {
    const data = {
        date:       document.getElementById('app-date').value,
        time:       document.getElementById('app-time').value,
        status:     document.getElementById('app-status').value,
        patient_id: document.getElementById('app-patient-id').value
    };
    try {
        const response = await fetch('/appointment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        if (response.ok) {
            setResult('app-create-result', `✓ Cita registrada — ID: ${result.id}, ${result.date} ${result.time}`);
        } else {
            setResult('app-create-result', `Error: ${result.error}`, true);
        }
    } catch (err) {
        setResult('app-create-result', 'Error de conexión con el servidor.', true);
    }
}

async function getAllAppointments() {
    try {
        const response = await fetch('/appointment');
        const data = await response.json();
        renderList('app-all-result', data);
    } catch (err) {
        document.getElementById('app-all-result').innerHTML = '<li>Error de conexión.</li>';
    }
}

async function getAppointmentById() {
    const id = document.getElementById('app-id').value;
    try {
        const response = await fetch(`/appointment/${id}`);
        const data = await response.json();
        if (response.ok) {
            renderList('app-one-result', data);
        } else {
            document.getElementById('app-one-result').innerHTML = `<li>${data.error}</li>`;
        }
    } catch (err) {
        document.getElementById('app-one-result').innerHTML = '<li>Error de conexión.</li>';
    }
}

async function deleteAppointment() {
    const id = document.getElementById('app-delete-id').value;
    try {
        const response = await fetch(`/appointment/${id}`, { method: 'DELETE' });
        const result = await response.json();
        if (response.ok) {
            setResult('app-delete-result', `✓ ${result.message}`);
        } else {
            setResult('app-delete-result', `Error: ${result.error}`, true);
        }
    } catch (err) {
        setResult('app-delete-result', 'Error de conexión con el servidor.', true);
    }
}

// ===== PROCEDIMIENTOS =====

async function createProcedure() {
    const data = {
        name:        document.getElementById('proc-name').value,
        description: document.getElementById('proc-description').value
    };
    try {
        const response = await fetch('/procedure', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        if (response.ok) {
            setResult('proc-create-result', `✓ Procedimiento registrado — ID: ${result.id}, ${result.name}`);
        } else {
            setResult('proc-create-result', `Error: ${result.error}`, true);
        }
    } catch (err) {
        setResult('proc-create-result', 'Error de conexión con el servidor.', true);
    }
}

async function getAllProcedures() {
    try {
        const response = await fetch('/procedure');
        const data = await response.json();
        renderList('proc-all-result', data);
    } catch (err) {
        document.getElementById('proc-all-result').innerHTML = '<li>Error de conexión.</li>';
    }
}

async function getProcedureById() {
    const id = document.getElementById('proc-id').value;
    try {
        const response = await fetch(`/procedure/${id}`);
        const data = await response.json();
        if (response.ok) {
            renderList('proc-one-result', data);
        } else {
            document.getElementById('proc-one-result').innerHTML = `<li>${data.error}</li>`;
        }
    } catch (err) {
        document.getElementById('proc-one-result').innerHTML = '<li>Error de conexión.</li>';
    }
}

async function deleteProcedure() {
    const id = document.getElementById('proc-delete-id').value;
    try {
        const response = await fetch(`/procedure/${id}`, { method: 'DELETE' });
        const result = await response.json();
        if (response.ok) {
            setResult('proc-delete-result', `✓ ${result.message}`);
        } else {
            setResult('proc-delete-result', `Error: ${result.error}`, true);
        }
    } catch (err) {
        setResult('proc-delete-result', 'Error de conexión con el servidor.', true);
    }
}

// ===== VINCULAR PROCEDIMIENTO → CITA =====

async function linkProcedureToAppointment() {
    const data = {
        procedure_id:   document.getElementById('link-proc-id').value,
        appointment_id: document.getElementById('link-app-id').value,
        notes:          document.getElementById('link-notes').value
    };
    try {
        const response = await fetch('/procedure/appointment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        if (response.ok) {
            setResult('link-result', `✓ Vinculado — Procedimiento ${result.procedure_id} → Cita ${result.appointment_id}`);
        } else {
            setResult('link-result', `Error: ${result.error}`, true);
        }
    } catch (err) {
        setResult('link-result', 'Error de conexión con el servidor.', true);
    }
}

async function getProceduresByAppointment() {
    const id = document.getElementById('link-app-id-search').value;
    try {
        const response = await fetch(`/procedure/appointment/${id}`);
        const data = await response.json();
        renderList('link-search-result', data);
    } catch (err) {
        document.getElementById('link-search-result').innerHTML = '<li>Error de conexión.</li>';
    }
}