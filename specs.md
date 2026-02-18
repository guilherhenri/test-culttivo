Instruções do Teste Técnico para Backend

Objetivo do Teste
O objetivo é avaliar sua habilidade em trabalhar com Node.js, integração com APIs externas, criação de endpoints RESTful e persistência de dados. Você deve se conectar à API da VIACEP e implementar as seguintes funcionalidades, com foco em construir um backend de API que utilize dados para um frontend que consuma informações sobre os CEPS da VIACEP.
Requisitos do Teste

1. Conexão com a API da VIACEP Implemente uma integração com a API da VIACEP para capturar informações dos ceps e exportar endpoints que servirão esses dados a um frontend.
   Endpoints da API da VIACEO que serão usados:
   Listagem de CEPS:
   OBTER https://viacep.com.br/ws/RS/Porto%20Alegre/Domingos/json/
   Detalhes de um CEP específico: GET https://viacep.com.br/ws/01001000/json/

Funcionalidades para Implementação

1. Endpoint da Listagem do CEP
   Implemente um endpoint para retornar a lista do CEPS
   Cada CEP deve incluir ao menos rua, cidade,bairro,cep, estado.
2. Endpoint para Detalhes de um CEP
   Crie um endpoint que receba o ID do CEP como parâmetro e retorne informações elaboradas sobre o CEP específico.
3. Edição de CEP
   Implemente um endpoint para editar informações de um CEP específico. As edições devem ser persistidas localmente (por exemplo, em um banco de dados como SQLite, MongoDB, ou em arquivos JSON).
   As alterações deverão ser recuperadas mesmo após o reinício do servidor.
4. Favoritar CEP
   Implemente um endpoint para favoritar/desfavoritar CEP. O status de favorito deve ser persistido para que permaneça mesmo após a reinicialização do servidor.
   Garanta que cada CEP possa ser marcado ou desmarcado como favorito individualmente.
5. Endpoint para Listar CEPS Favoritos
   Crie um endpoint para listar todos os CEPS favoritos, retornando apenas os que foram marcados como favoritos.
   Requisitos Técnicos

Utilize Node.js para desenvolver uma API.

Conecte-se à API do ViaCep usando fetch ou uma biblioteca HTTP como Axios .
Armazene dados localmente usando um banco de dados (SQLite, MongoDB ou similar) ou em arquivos JSON.
Organize o código em uma estrutura limpa e modular, com separação de rotas, drivers e serviços.
Garanta que todos os dados editados e favoritos sejam persistentes.
Adicione tratamento de erros e valide o status das requisições para evitar falhas.
Envio do Projeto

Ao finalizar o desenvolvimento, garanta que o projeto funcione localmente e que os endpoints estejam documentados para facilitar o uso no frontend. O projeto deve ser enviado através de um repositório no GitHub. Inclui um README com instruções para configuração e execução do projeto.
