function showLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';

    const tabs = document.querySelectorAll('.tab-btn');
    tabs[0].classList.add('active');
    tabs[1].classList.remove('active');
}

function showRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';

    const tabs = document.querySelectorAll('.tab-btn');
    tabs[0].classList.remove('active');
    tabs[1].classList.add('active');
}

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (email && password) {
        const user = {
            name: email.split('@')[0],
            email: email,
            type: 'usuario'
        };

        localStorage.setItem('currentUser', JSON.stringify(user));
        showDashboard();
    } else {
        alert('Por favor completa todos los campos');
    }
}

function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const type = document.getElementById('regType').value;

    if (name && email && password) {
        const user = {
            name: name,
            email: email,
            type: type
        };

        localStorage.setItem('currentUser', JSON.stringify(user));
        alert('Cuenta creada exitosamente');
        showDashboard();
    } else {
        alert('Por favor completa todos los campos');
    }
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    document.getElementById('authContainer').style.display = 'flex';
    document.getElementById('dashboardContainer').style.display = 'none';
}

function showDashboard() {
    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (user) {
        document.getElementById('userName').textContent = user.name;
        document.getElementById('authContainer').style.display = 'none';
        document.getElementById('dashboardContainer').style.display = 'block';

        drawPieChart();
    }
}

function drawPieChart() {
    const canvas = document.getElementById('pieChart');
    const ctx = canvas.getContext('2d');

    const data = [
        { label: 'Aceptadas', value: 23, color: '#4CAF50' },
        { label: 'En revisión', value: 45, color: '#FFC107' },
        { label: 'Enviadas', value: 18, color: '#2196F3' },
        { label: 'Rechazadas', value: 14, color: '#f44336' }
    ];

    const total = data.reduce((sum, item) => sum + item.value, 0);
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 120;

    let currentAngle = -Math.PI / 2;

    data.forEach(item => {
        const sliceAngle = (item.value / total) * 2 * Math.PI;

        ctx.beginPath();
        ctx.fillStyle = item.color;
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'white';
        ctx.lineWidth = 3;
        ctx.stroke();

        currentAngle += sliceAngle;
    });
}

window.onload = function() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (user) {
        showDashboard();
    }
};

window.showLogin = showLogin;
window.showRegister = showRegister;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.handleLogout = handleLogout;
