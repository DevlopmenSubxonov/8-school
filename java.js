// Chart.js uchun
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

// O'quvchi kabineti (Dashboard)
function openDashboard(studentId = "8-001") { // Default ID
    document.getElementById('studentDashboard').style.display = 'flex';
    document.body.style.overflow = 'hidden';
    document.getElementById('studentNameDisplay').innerText = `(${studentId} - Jasur Alimov)`;
    loadGradeChart();
}

function closeDashboard() {
    document.getElementById('studentDashboard').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function loadGradeChart() {
    const ctx = document.getElementById('gradeChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Sent', 'Okt', 'Noy', 'Dek', 'Yan', 'Fev'],
            datasets: [{
                label: 'O\'rtacha baho',
                data: [4.2, 4.5, 4.3, 4.7, 4.8, 4.9],
                borderColor: var_primary, // CSS variable ni JS da ishlatish
                backgroundColor: 'rgba(0,35,102,0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, max: 5 }
            }
        }
    });
}

// Murojaat yuborish
function sendTicket() {
    Swal.fire('Rahmat!', 'Murojaatingiz qabul qilindi. Tez orada javob beriladi.', 'success');
}

// Hujjat yuklash
function downloadDoc(docName) {
    Swal.fire({
        title: 'Yuklanmoqda',
        text: docName + ' yuklab olinmoqda...',
        icon: 'info',
        timer: 1500,
        showConfirmButton: false
    }).then(() => {
        Swal.fire('Tayyor!', docName + ' qurilmangizga yuklandi.', 'success');
    });
}

// Global CSS variablesni JS ga olib kelish
const style = getComputedStyle(document.body);
const var_primary = style.getPropertyValue('--primary');


// "KABINET" tugmasiga o'quvchi panelini ochish funksiyasini ulash
document.querySelector('.navbar-nav .btn.btn-primary').addEventListener('click', function(e) {
    e.preventDefault(); // Default harakatni to'xtatish
    openDashboard("8-001"); // Misol uchun, 8-001 ID li o'quvchi uchun ochish
});