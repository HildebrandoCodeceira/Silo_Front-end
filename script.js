document.addEventListener('DOMContentLoaded', function() {
    // Atualizar data e hora atual
    function updateDateTime() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        document.getElementById('current-date').textContent = now.toLocaleDateString('pt-BR', options);
    }
    
    updateDateTime();
    setInterval(updateDateTime, 60000); // Atualizar a cada minuto
    
    // Configuração do gráfico principal
    const ctx = document.getElementById('mainChart').getContext('2d');
    
    // Dados do gráfico
    const data = {
        labels: ['01/09', '02/09', '03/09', '04/09', '05/09', '06/09', '07/09'],
        datasets: [
            {
                label: 'Umidade (%)',
                data: [45, 38, 42, 35, 40, 37, 35],
                borderColor: 'rgba(52, 152, 219, 1)',
                backgroundColor: 'rgba(52, 152, 219, 0.2)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            },
            {
                label: 'Temperatura (°C)',
                data: [22, 24, 25, 27, 24, 23, 24],
                borderColor: 'rgba(231, 76, 60, 1)',
                backgroundColor: 'rgba(231, 76, 60, 0.2)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            },
            {
                label: 'CO2 (ppm)',
                data: [420, 450, 480, 500, 470, 450, 440],
                borderColor: 'rgba(46, 204, 113, 1)',
                backgroundColor: 'rgba(46, 204, 113, 0.2)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            }
        ]
    };
    
    // Opções do gráfico
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: false,
                ticks: {
                    callback: function(value) {
                        return value;
                    }
                }
            }
        },
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Monitoramento - Últimos 7 dias'
            }
        }
    };
    
    // Criar o gráfico
    const myChart = new Chart(ctx, {
        type: 'line',
        data: data,
        options: options
    });
    
    // Simular dados em tempo real (apenas para demonstração)
    setInterval(() => {
        // Gerar valores aleatórios para demonstração
        const randomValue = () => Math.floor(Math.random() * 10) + 1;
        
        // Atualizar cards (apenas para demonstração)
        document.querySelectorAll('.card-value').forEach(card => {
            const label = card.nextElementSibling.textContent;
            if (label.includes('Saúde')) {
                card.textContent = Math.floor(85 + randomValue()) + '%';
            } else if (label.includes('Umidade')) {
                card.textContent = Math.floor(30 + randomValue()) + '%';
            } else if (label.includes('Alertas')) {
                card.textContent = Math.floor(3 + randomValue() / 3);
            } else if (label.includes('Temperatura')) {
                card.textContent = Math.floor(22 + randomValue()) + '°C';
            } else if (label.includes('CO2')) {
                card.textContent = Math.floor(400 + randomValue() * 20) + 'ppm';
            }
        });
    }, 10000); // Atualizar a cada 10 segundos
});