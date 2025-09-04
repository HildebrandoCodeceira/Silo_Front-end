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
        
        // Definir datas padrão para os filtros (últimos 7 dias)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        
        document.getElementById('data-inicio').valueAsDate = sevenDaysAgo;
        document.getElementById('data-fim').valueAsDate = new Date();
    }
    
    updateDateTime();
    
    // Configuração do gráfico de relatórios
    const ctx = document.getElementById('reportChart').getContext('2d');
    
    // Dados do gráfico
    const data = {
        labels: ['Umidade', 'Temperatura', 'CO2', 'Crescimento', 'Pragas'],
        datasets: [{
            label: 'Ocorrências por Tipo',
            data: [12, 8, 5, 3, 2],
            backgroundColor: [
                'rgba(52, 152, 219, 0.7)',
                'rgba(231, 76, 60, 0.7)',
                'rgba(46, 204, 113, 0.7)',
                'rgba(155, 89, 182, 0.7)',
                'rgba(241, 196, 15, 0.7)'
            ],
            borderColor: [
                'rgba(52, 152, 219, 1)',
                'rgba(231, 76, 60, 1)',
                'rgba(46, 204, 113, 1)',
                'rgba(155, 89, 182, 1)',
                'rgba(241, 196, 15, 1)'
            ],
            borderWidth: 1
        }]
    };
    
    // Opções do gráfico
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Distribuição de Ocorrências por Tipo'
            }
        }
    };
    
    // Criar o gráfico
    const reportChart = new Chart(ctx, {
        type: 'bar',
        data: data,
        options: options
    });
});

// Função para filtrar relatórios
function filtrarRelatorios() {
    // Esta função seria implementada para buscar dados do servidor
    // Aqui é apenas uma simulação para demonstração
    const tipoOcorrencia = document.getElementById('tipo-ocorrencia').value;
    const dataInicio = document.getElementById('data-inicio').value;
    const dataFim = document.getElementById('data-fim').value;
    
    alert(`Filtrando por: ${tipoOcorrencia}\nDe: ${dataInicio}\nAté: ${dataFim}`);
    
    // Em uma implementação real, aqui faríamos uma requisição ao servidor
    // para buscar os dados filtrados e atualizar a tabela e o gráfico
}