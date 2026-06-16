// SUAS CHAVES DO SUPABASE
const urlDoSupabase = 'https://duoiynnyrgcdxyqdhlds.supabase.co';
const chaveDoSupabase = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR1b2l5bm55cmdjZHh5cWRobGRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ5NzY0MjQsImV4cCI6MjA5MDU1MjQyNH0.izReIXzFHoIyvmJayOC7UNaSP5p0-v8bFyPvYTbLiIE';

const clienteSupabase = window.supabase.createClient(urlDoSupabase, chaveDoSupabase);

// Elementos da tela
const telaLogin = document.getElementById('telaLogin');
const telaCadastro = document.getElementById('telaCadastro');
const botaoLogin = document.getElementById('botaoLogin');
const botaoCadastrar = document.getElementById('botaoCadastrar');
const botaoSair = document.getElementById('botaoSair');

// --- SISTEMA DE NOTIFICAÇÃO (TOAST) ---
function mostrarAviso(mensagem, tipo) {
    const toast = document.getElementById('toast');
    toast.innerText = mensagem;
    toast.className = `toast show ${tipo}`; 
    
    setTimeout(() => {
        toast.className = 'toast hidden';
    }, 3500);
}

// --- 1. LÓGICA DE LOGIN ---
botaoLogin.addEventListener('click', async () => {
    // Usamos o .trim() para limpar espaços em branco indesejados
    const email = document.getElementById('loginEmail').value.trim();
    const senha = document.getElementById('loginSenha').value;

    if(!email || !senha) return mostrarAviso("Preencha e-mail e senha!", "erro");

    botaoLogin.innerText = "Verificando...";
    botaoLogin.disabled = true;
    
    const { data, error } = await clienteSupabase.auth.signInWithPassword({ email, password: senha });

    if (error) {
        mostrarAviso("E-mail ou senha incorretos.", "erro");
        botaoLogin.innerText = "Entrar no Sistema";
        botaoLogin.disabled = false;
    } else {
        mostrarAviso("Bem-vindo de volta!", "sucesso");
        telaLogin.style.display = 'none';
        telaCadastro.style.display = 'flex'; 
        botaoLogin.innerText = "Entrar no Sistema";
        botaoLogin.disabled = false;
    }
});

// --- 2. LÓGICA DE CADASTRO DO NOVO MORADOR ---
botaoCadastrar.addEventListener('click', async () => {
    // Usamos o .trim() no e-mail também para evitar erros no banco de dados
    const nome = document.getElementById('nome').value;
    const bloco = document.getElementById('bloco').value;
    const apartamento = document.getElementById('apartamento').value;
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;
    const isAdmin = document.getElementById('isAdmin').checked;

    if (!nome || !bloco || !apartamento || !email || !senha) {
        return mostrarAviso("Por favor, preencha todos os campos do formulário.", "erro");
    }

    botaoCadastrar.innerText = "Cadastrando morador...";
    botaoCadastrar.disabled = true;

    const { data, error } = await clienteSupabase.auth.signUp({
        email: email,
        password: senha,
        options: {
            data: {
                nome_completo: nome,
                bloco: bloco,
                apartamento: apartamento,
                is_admin: isAdmin
            }
        }
    });

    if (error) {
        mostrarAviso("Erro ao cadastrar: " + error.message, "erro");
    } else {
        mostrarAviso("Morador cadastrado com sucesso!", "sucesso");
        
        // Limpa os campos após o sucesso
        document.getElementById('nome').value = '';
        document.getElementById('bloco').value = '';
        document.getElementById('apartamento').value = '';
        document.getElementById('email').value = '';
        document.getElementById('senha').value = '';
        document.getElementById('isAdmin').checked = false;
    }
    
    botaoCadastrar.innerText = "Cadastrar Morador";
    botaoCadastrar.disabled = false;
});

// --- 3. LÓGICA DE SAIR (LOGOUT) ---
botaoSair.addEventListener('click', async () => {
    await clienteSupabase.auth.signOut();
    telaCadastro.style.display = 'none';
    telaLogin.style.display = 'flex';
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginSenha').value = '';
    mostrarAviso("Você saiu do sistema.", "sucesso");
});