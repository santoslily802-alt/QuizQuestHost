# Instruções para Upload na Hostinger

## Passos para Publicar

### 1. Faça o Build do Projeto
```bash
npm install
npm run build
```

### 2. Acesse o File Manager da Hostinger
- Entre no painel da Hostinger
- Vá em "Gerenciador de Arquivos" (File Manager)
- Navegue até a pasta `public_html`

### 3. Limpe a Pasta public_html
- Delete todos os arquivos existentes em `public_html`
- **IMPORTANTE**: Não delete a própria pasta `public_html`, apenas seu conteúdo

### 4. Upload dos Arquivos
- Faça upload de **TODO** o conteúdo da pasta `dist/` para dentro de `public_html`
- Certifique-se de que o arquivo `.htaccess` foi incluído
- A estrutura deve ficar assim:
```
public_html/
  ├── .htaccess
  ├── index.html
  ├── assets/
  │   ├── index-xxxxx.js
  │   ├── index-xxxxx.css
  │   └── (outras imagens e arquivos)
  └── (outros arquivos do build)
```

### 5. Configurar Permissões (se necessário)
- Arquivos: 644
- Pastas: 755
- .htaccess: 644

### 6. Testar
- Acesse seu domínio: https://wheat-lemur-290123.hostingersite.com/
- O site deve carregar sem erro 403

## Solução de Problemas

### Erro 403 Persiste?
1. Verifique se `index.html` está na raiz de `public_html`
2. Verifique permissões dos arquivos (644)
3. Verifique se `.htaccess` está presente
4. Limpe o cache do navegador (Ctrl + Shift + Delete)

### Página em Branco?
1. Abra o Console do Navegador (F12)
2. Verifique se há erros de carregamento
3. Certifique-se de que todos os arquivos da pasta `dist/` foram enviados

### Rotas não Funcionam?
1. Verifique se `.htaccess` está na pasta `public_html`
2. Verifique se mod_rewrite está ativado no servidor

## Notas Importantes

- Este build é **frontend-only** (sem backend Node.js)
- Os dados são salvos no **localStorage** do navegador
- Para versão com backend real, você precisaria de VPS ou Cloud Hosting
- O quiz funciona 100% no navegador do usuário
