
const formLivro = document.getElementById('form-livro');

if (formLivro) {

    const parametrosUrl = new URLSearchParams(window.location.search);
    const idParaEditar = parametrosUrl.get('id');

    let listaLivros = JSON.parse(localStorage.getItem('acervoLivros')) || [];


    if (idParaEditar) {
        
        document.querySelector('h2').innerText = 'Editar Livro';
        document.getElementById('.btn-salvar').innerHTML = '<i class="fas fa-sync-alt"></i> Atualizar Livro';

        
        const livroEncontrado = listaLivros.find(livro => livro.id == idParaEditar);

        console.log("ID vindo da URL:", idParaEditar);
        console.log("Livro encontrado no LocalStorage:", livroEncontrado);

        if (livroEncontrado) {
            
            document.getElementById('isbn').value = livroEncontrado.isbn;
            document.getElementById('titulo').value = livroEncontrado.titulo;
            document.getElementById('autor').value = livroEncontrado.autor;
            document.getElementById('editora').value = livroEncontrado.editora;
            document.getElementById('ano').value = livroEncontrado.ano;
            document.getElementById('assunto').value = livroEncontrado.assunto;
            document.getElementById('quantidade').value = livroEncontrado.quantidade;
            document.getElementById('preco-venda').value = livroEncontrado.precoVenda;
            document.getElementById('preco-aluguel').value = livroEncontrado.precoAluguel;
            document.getElementById('taxa-renovacao').value = livroEncontrado.taxaRenovacao;

            
            if (livroEncontrado.servePara) {
                document.querySelector(`input[name="serve_para"][value="${livroEncontrado.servePara}"]`).checked = true;
            }
            if (livroEncontrado.origem) {
                document.querySelector(`input[name="origem"][value="${livroEncontrado.origem}"]`).checked = true;
            }
        }
    }

   
    formLivro.addEventListener('submit', function (event) {
        event.preventDefault();

        
        const novoLivro = {
            isbn: document.getElementById('isbn').value,
            titulo: document.getElementById('titulo').value,
            autor: document.getElementById('autor').value,
            editora: document.getElementById('editora').value,
            ano: document.getElementById('ano').value,
            assunto: document.getElementById('assunto').value,
            quantidade: document.getElementById('quantidade').value,
            servePara: document.querySelector('input[name="serve_para"]:checked').value,
            origem: document.querySelector('input[name="origem"]:checked').value,
            precoVenda: document.getElementById('preco-venda').value,
            precoAluguel: document.getElementById('preco-aluguel').value,
            taxaRenovacao: document.getElementById('taxa-renovacao').value
        };

        
        if (idParaEditar) {
            
            novoLivro.id = Number(idParaEditar); // Mantém o ID original do livro

            
            const index = listaLivros.findIndex(livro => livro.id == idParaEditar);

            
            listaLivros[index] = novoLivro;

            alert('Livro atualizado com sucesso!');
        } else {
            
            novoLivro.id = Date.now(); // Cria um ID novo
            listaLivros.push(novoLivro); // Empurra para o final da lista
            alert('Livro gravado com sucesso no acervo!');
        }

        
        localStorage.setItem('acervoLivros', JSON.stringify(listaLivros));
        window.location.href = 'listar-livros.html';
    });
}


const corpoTabela = document.getElementById('corpo-tabela-livros');

if (corpoTabela) {

    function carregarTabelaLivros() {
        let listaLivros = JSON.parse(localStorage.getItem('acervoLivros')) || [];
        corpoTabela.innerHTML = '';

        listaLivros.forEach(function (livro) {
            const linhaHTML = `
                <tr class="hover:bg-gray-50 transition-colors">
                    <td class="p-4 text-sm text-gray-500">${livro.id}</td>
                    <td class="p-4 text-sm font-semibold text-gray-700">${livro.isbn}</td>
                    <td class="p-4 text-sm text-gray-900">${livro.titulo}</td>
                    <td class="p-4 text-sm text-gray-600">${livro.autor}</td>
                    <td class="p-4 text-sm text-gray-600">${livro.assunto}</td>
                    <td class="p-4 text-sm text-center font-bold ${Number(livro.quantidade) === 0 ? 'text-red-500' : 'text-gray-700'}">${livro.quantidade}</td>
                    <td class="p-4 text-center">
                        
                        <a href="cadastrar-livro.html?id=${livro.id}" class="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded text-xs transition-colors inline-flex items-center justify-center mr-1" title="Editar">
                            <i class="fas fa-edit"></i>
                        </a>
                        
                        <button data-id="${livro.id}" class="btn-excluir bg-red-600 hover:bg-red-700 text-white p-2 rounded text-xs transition-colors inline-flex items-center justify-center" title="Excluir">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            corpoTabela.innerHTML += linhaHTML;
        });
    }

    function excluirLivro(idDeletar) {
        let listaLivros = JSON.parse(localStorage.getItem('acervoLivros')) || [];
        listaLivros = listaLivros.filter(livro => livro.id !== idDeletar);
        localStorage.setItem('acervoLivros', JSON.stringify(listaLivros));
        carregarTabelaLivros();
    }

    corpoTabela.addEventListener('click', function (event) {
        const botaoExcluir = event.target.closest('.btn-excluir');
        if (botaoExcluir) {
            const idLivro = Number(botaoExcluir.dataset.id);
            if (confirm('Deseja realmente excluir este livro do acervo?')) {
                excluirLivro(idLivro);
            }
        }
    });

    carregarTabelaLivros();
}