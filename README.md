# 📱 Catálogo Interativo Mobile

Aplicativo mobile desenvolvido com React Native + Expo para listagem de produtos por categoria, consumo de API REST e navegação entre telas.

---

## 🚀 Funcionalidades

- 🔐 Tela de login com validação de campos
- 🛍️ Listagem de produtos por categoria (masculino e feminino)
- 📦 Consumo de API REST utilizando Axios
- 📄 Tela de detalhes do produto com informações completas
- 🧭 Navegação entre telas com Stack e Tabs
- ⚙️ Tela de configurações
- 🔓 Logout funcional

---

## 🛠️ Tecnologias utilizadas

- React Native
- Expo
- Axios
- React Navigation (Stack + Tabs)
- JavaScript (ES6+)
- DummyJSON API

---

## 🔗 API utilizada

https://dummyjson.com/docs

Endpoints principais:

- Produtos por categoria: https://dummyjson.com/products/category/{categoria}
- Produto por ID: https://dummyjson.com/products/{id}

---

## 📁 Estrutura do projeto

```bash
src/
├── screens/
│   ├── LoginScreen/
│   ├── HomeScreen/
│   ├── ProductDetailScreen/
│   ├── ConfigScreen/
│
├── components/
│   ├── ProductCard/
│
├── navigation/
│   ├── AppNavigator.js
│   ├── HomeTabs.js
│   ├── HomeStack.js
│
├── services/
│   ├── api.js
```



---

## ▶️ Como executar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/nome-do-repo.git
```
### 2. Acesse a Pasta

```bash
cd nome-do-repo
```

### 3. Instale as Dependências

```bash
npm install
```

### 4. Inicie o Projeto

```bash
npx expo start
```

### 4. Execute no celular

- Baixe o Expo go
- Leia o QR Code exibido no terminal

---

## 📱 Telas do aplicativo
🔐 Login

Tela de autenticação com validação de campos obrigatórios e verificação de usuário e senha.

🏠 Home

  -  Listagem de produtos organizados por categorias (masculino e feminino), com navegação por abas.

📄 Detalhes do produto

  -  Exibe imagem, título, preço, desconto e descrição do produto selecionado.

⚙️ Configurações

  -  Tela com informações do usuário e opção de logout.
