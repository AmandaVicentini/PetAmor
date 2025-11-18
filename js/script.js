// ===================================================
// ARQUIVO JAVASCRIPT - FUNÇÃO DE FEEDBACK DE FORMULÁRIO
// ===================================================

// REQUISITO: FEEDBACK DO FORMULÁRIO DE AGENDAMENTO
const form = document.getElementById('formAgendamento');
if (form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault(); 
        
        // Exibe uma mensagem de feedback elegante
        alert('✅ Agendamento enviado com sucesso! O PetAmor entrará em contato para confirmar sua solicitação. Obrigado!');
        
        // Limpa todos os campos do formulário
        form.reset();
    });
}