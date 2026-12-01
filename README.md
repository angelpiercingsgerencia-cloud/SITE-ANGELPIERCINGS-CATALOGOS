# Angelpiercings · Catálogo profissional

Vitrine responsiva para montar catálogos de joias em imagem. Os produtos, modelos, códigos e fotos vêm da loja Angelpiercings. Cada seleção fica salva no navegador em que foi criada.

## Publicar na Vercel

1. Extraia o ZIP. Envie o conteúdo da pasta `angelpiercings` a um repositório GitHub, incluindo as pastas `api`, `lib`, `public` e o arquivo `vercel.json`.
2. Na Vercel, abra **Add New → Project**, selecione o repositório e clique em **Import**.
3. Em **Root Directory**, selecione a pasta que contém `vercel.json`. Se ele estiver na raiz do repositório, mantenha o padrão.
4. Escolha **Other** em **Framework Preset**, deixe o comando de build em branco e clique em **Deploy**. O projeto já define a pasta de saída como `public`.
5. Abra o endereço gerado. Selecione uma joia, abra **Minha seleção** e baixe uma imagem para conferir a publicação.

Se preferir publicar pelo terminal, abra a pasta extraída que contém `vercel.json` e execute `npx vercel --prod`. Entre na sua conta quando a Vercel solicitar.

A vitrine, a busca, os filtros e a exportação em imagem funcionam com o catálogo público. A integração abaixo habilita a edição compartilhada de categorias.

## Ativar o painel de categorias

1. Conecte um banco **Upstash Redis** ao projeto, pelo Marketplace da Vercel ou usando suas credenciais REST de um banco existente.
2. Em **Settings → Environment Variables**, configure as variáveis abaixo para **Production**. Para testar em **Preview**, use um banco separado.
3. Faça um novo deploy, abra **Administrar categorias** no rodapé e entre com o usuário e a senha configurados.

| Variável | Valor |
| --- | --- |
| `ADMIN_USERNAME` | Nome do administrador. O padrão é `admin`. |
| `ADMIN_PASSWORD` | Uma nova senha definida por você. |
| `UPSTASH_REDIS_REST_URL` | URL HTTPS da API REST do banco. |
| `UPSTASH_REDIS_REST_TOKEN` | Token REST com leitura e escrita. |

Também são aceitos os nomes `KV_REST_API_URL` e `KV_REST_API_TOKEN` fornecidos por algumas integrações. Mantenha credenciais nas variáveis de ambiente.

O painel começa com as categorias da loja e permite criar páginas, renomear, ordenar, mover, ocultar e restaurar categorias. Personalizações anteriores armazenadas no Apps Script precisam ser transferidas separadamente.

## Montar um catálogo

- Escolha uma categoria e busque pelo nome, código ou modelo. **Filtros** abre as subcategorias e as palavras frequentes da categoria.
- Clique em **+** nas peças desejadas. A seleção acompanha a navegação entre categorias.
- Abra **Minha seleção** para editar foto, valor e legenda. **Duplicar linha** permite apresentar a mesma peça com outro preço ou foto.
- Use **Aplicar** para preencher o mesmo valor em todas as linhas, ou deixe o campo de preço vazio.
- **Baixar imagem do catálogo** gera um PNG com as peças da seleção. Os preços digitados pertencem à seleção e não alteram a loja de origem.

## Rodar localmente

Instale Node.js 24 e, na pasta que contém `package.json`, execute:

```sh
npm run dev
```

Abra `http://localhost:3000`. Para testar a administração local, copie `.env.example` para `.env.local` e preencha os dados de um banco de teste.

## Arquivos principais

| Caminho | Função |
| --- | --- |
| `public/index.html`, `public/style.css` | Estrutura, tipografia, cores e layout responsivo. |
| `public/assets/editorial*.webp` | Imagem ilustrativa da capa em duas resoluções. As fotos dos produtos vêm do catálogo. |
| `public/app.js`, `public/selection.js`, `public/catalog-image.js` | Navegação, seleção e exportação em PNG. |
| `public/admin.js`, `lib/admin.js` | Editor de categorias, sessões e persistência. |
| `api/catalog.js`, `lib/catalog.js`, `lib/upstream.js` | API, leitura das páginas e extração dos dados. |

A API reaproveita consultas por até 15 minutos. A disponibilidade das peças e fotos depende da loja de origem. A sessão administrativa expira após seis horas de inatividade.

## Referências

- [Vercel · Funções Node.js](https://vercel.com/docs/functions/runtimes/node-js)
- [Vercel · Publicação com Git](https://vercel.com/docs/deployments)
- [Upstash · API REST do Redis](https://upstash.com/docs/redis/features/restapi)
- [Angelpiercings · Catálogo de origem](https://www.catalogoap.com.br/)
