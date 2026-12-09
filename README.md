# WS em Dia — blog do WS Controle Financeiro

Blog estático feito com Jekyll e GitHub Pages. A identidade visual usa verde e laranja do WS, com leitura simples, busca por assunto, página de artigo, feed RSS, sitemap e um painel de publicações em `/admin/`.

## Publicar no GitHub Pages

1. Mantenha este repositório público e envie todos os arquivos para a raiz da branch `main`.
2. No GitHub, abra **Settings → Pages** e escolha **GitHub Actions** como origem de publicação.
3. A workflow `.github/workflows/pages.yml` fará o build e a publicação a cada novo commit na `main`.
4. Em **Settings → Pages → Custom domain**, informe `blog.wscontrolefinanceiro.com.br` e salve. O arquivo `CNAME` já está configurado com esse endereço.
5. Na HostGator, abra a Zona DNS e crie somente este registro, se ainda não existir:

   | Tipo | Nome | Destino |
   | --- | --- | --- |
   | CNAME | `blog` | `wian27.github.io` |

   Não altere os registros do domínio principal, do `www` nem do e-mail. Se já houver uma entrada DNS chamada `blog`, revise-a antes de criar outra. A propagação pode levar algumas horas.

## Usar o painel de publicações

1. Acesse `https://blog.wscontrolefinanceiro.com.br/admin/` depois que o Pages e o DNS estiverem ativos.
2. Toque em **Sign in with Token** e use o link indicado pelo próprio painel para criar um token de acesso fino do GitHub.
3. Limite o token ao repositório `wian27/blog-ws-controle-financeiro` e dê somente **Contents: Read and write**. Não é necessário liberar acesso a outros repositórios ou permissões administrativas.
4. Guarde o token em local seguro e cole-o no painel. O CMS o mantém no armazenamento local deste navegador para facilitar os próximos acessos. Em um aparelho compartilhado, saia do painel ao terminar e remova a sessão.
5. Abra **Publicações → New Publicação**, preencha título, resumo, data, assunto e conteúdo. Deixe **Publicar agora** ligado para publicar ou desligue para salvar como rascunho.
6. Ao salvar, o painel grava o artigo no GitHub. A workflow reconstrói o site; quando terminar, a publicação aparece no blog.

O repositório é público, portanto os artigos e arquivos de imagem não são privados. Nunca coloque senhas, tokens, dados de clientes ou informações financeiras reais no repositório. O token do CMS não deve ser escrito nos arquivos do site.

## Criar conteúdo

O painel salva os artigos em `_posts` como Markdown. As imagens enviadas pelo CMS ficam em `assets/uploads`. O blog foi inspirado em padrões comuns de blogs brasileiros de finanças — categorias objetivas, guias práticos, exemplos cotidianos e linguagem direta — sem reutilizar textos, marcas ou layouts de terceiros.

Pautas iniciais focam nas diferenças entre movimentações pessoais e do negócio, organização de contas e criação de uma rotina realista de registros. Conteúdos sobre contabilidade, impostos, crédito ou investimentos devem ser revisados e citar fontes adequadas antes de serem apresentados como orientação.

## Referências oficiais da configuração

- [GitHub Pages: domínio personalizado](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
- [HostGator: editar registros DNS](https://suporte.hostgator.com.br/hc/pt-br/articles/30813120385427-Como-criar-ou-alterar-um-registro-A-MX-TXT-CNAME-e-outros-na-Zona-DNS)
- [Sveltia CMS: backend GitHub e autenticação por token](https://sveltiacms.app/docs/backends/github)
- [Sveltia CMS: integração com Jekyll](https://sveltiacms.app/docs/frameworks/jekyll)
