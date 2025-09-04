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
    
    // Carregar configurações salvas (se existirem)
    carregarConfiguracoes();
});

// Função para carregar configurações salvas
function carregarConfiguracoes() {
    // Em uma implementação real, isso viria de uma API ou localStorage
    // Aqui estamos apenas simulando
    const configuracoes = {
        umidadeMin: 30,
        umidadeMax: 70,
        tempMin: 18,
        tempMax: 30,
        co2Max: 600,
        updateInterval: 5,
        notifications: 'enabled',
        theme: 'light'
    };
    
    // Preencher os campos com os valores
    document.getElementById('umidade-min').value = configuracoes.umidadeMin;
    document.getElementById('umidade-max').value = configuracoes.umidadeMax;
    document.getElementById('temp-min').value = configuracoes.tempMin;
    document.getElementById('temp-max').value = configuracoes.tempMax;
    document.getElementById('co2-max').value = configuracoes.co2Max;
    document.getElementById('update-interval').value = configuracoes.updateInterval;
    document.getElementById('notifications').value = configuracoes.notifications;
    document.getElementById('theme').value = configuracoes.theme;
}

// Função para salvar configurações
function salvarConfiguracoes() {
    // Coletar valores dos campos
    const configuracoes = {
        umidadeMin: document.getElementById('umidade-min').value,
        umidadeMax: document.getElementById('umidade-max').value,
        tempMin: document.getElementById('temp-min').value,
        tempMax: document.getElementById('temp-max').value,
        co2Max: document.getElementById('co2-max').value,
        updateInterval: document.getElementById('update-interval').value,
        notifications: document.getElementById('notifications').value,
        theme: document.getElementById('theme').value
    };
    
    // Em uma implementação real, enviaríamos para o servidor
    // Aqui apenas simulamos o salvamento
    alert('Configurações salvas com sucesso!');
    console.log('Configurações salvas:', configuracoes);
    
    // Em uma implementação real, salvaríamos no localStorage ou faríamos uma requisição API
    // localStorage.setItem('configuracoesMonitoramento', JSON.stringify(configuracoes));
}

// Função para restaurar configurações padrão
function restaurarPadroes() {
    if (confirm('Tem certeza que deseja restaurar as configurações padrão?')) {
        // Valores padrão
        document.getElementById('umidade-min').value = 30;
        document.getElementById('umidade-max').value = 70;
        document.getElementById('temp-min').value = 18;
        document.getElementById('temp-max').value = 30;
        document.getElementById('co2-max').value = 600;
        document.getElementById('update-interval').value = 5;
        document.getElementById('notifications').value = 'enabled';
        document.getElementById('theme').value = 'light';
        
        alert('Configurações padrão restauradas!');
    }
}