# 💰 Calculadora de Desconto

> Aplicação web responsiva para cálculo de descontos em produtos de e-commerce, desenvolvida com JavaScript ES6 e CSS Flexbox.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 🚀 Funcionalidades

- ✅ **Cálculo automático** de desconto percentual
- ✅ **Validação de dados** (campos vazios, valores negativos, desconto > 100%)
- ✅ **Formatação de moeda** brasileira (R$)
- ✅ **Layout responsivo** com CSS Flexbox
- ✅ **Design moderno** com gradiente e efeitos hover
- ✅ **Feedback visual** para o usuário (alertas, animações)

---

## 🛠️ Tecnologias Utilizadas

### Front-end
- **HTML5** - Estrutura semântica
- **CSS3** - Estilização e responsividade
  - Flexbox para layout
  - Gradientes e animações
  - Media queries para mobile
- **JavaScript ES6** - Lógica de negócio
  - Event listeners
  - Conversão de tipos
  - Validação de dados
  - API de Internacionalização (`toLocaleString`)

---

## 📦 Estrutura de Arquivos

```
calculadora-desconto/
│
├── index.html          # Estrutura HTML
├── styles.css          # Estilos e responsividade
├── script.js           # Lógica JavaScript
└── README.md           # Documentação
```

---

## 💻 Como Usar

### Pré-requisitos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/alberto2santos/calculadora-desconto.git
```

2. Navegue até a pasta:
```bash
cd calculadora-desconto
```

3. Abra o arquivo `index.html` no navegador:
   - **Opção 1:** Clique duas vezes no arquivo
   - **Opção 2:** Use Live Server no VSCode
   - **Opção 3:** Arraste o arquivo para o navegador

### Utilização

1. **Digite o preço original** do produto
2. **Digite o percentual de desconto** (0 a 100)
3. **Clique em "Calcular Desconto"**
4. O preço final será exibido automaticamente

---

## 🎨 Funcionalidades Técnicas

### Validações Implementadas
- ✅ Verifica campos vazios
- ✅ Valida preço maior que zero
- ✅ Valida desconto entre 0% e 100%
- ✅ Impede valores negativos

### Responsividade
- 📱 Mobile (até 600px)
- 💻 Desktop (acima de 600px)
- Testado em diferentes resoluções

### Formatação
```javascript
// Exemplo de formatação automática
Entrada: 100, 20%
Saída: R$ 80,00
```

---

## 📚 Conceitos Aplicados

Este projeto demonstra conhecimento em:

- **Manipulação do DOM** (`getElementById`, `addEventListener`)
- **Eventos JavaScript** (click events)
- **Conversão de tipos** (`Number()`)
- **Validação de dados** (condicionais `if/else`)
- **Formatação de moeda** (`toLocaleString`)
- **CSS Flexbox** (layout responsivo)
- **Media Queries** (design adaptativo)
- **Gradientes CSS** (estética moderna)
- **Transições e animações** (UX aprimorada)

---

## 🧪 Testes

### Cenários de Teste

| Preço (R$) | Desconto (%) | Resultado Esperado | Status |
|------------|--------------|-------------------|--------|
| 100 | 20 | R$ 80,00 | ✅ Pass |
| 50 | 10 | R$ 45,00 | ✅ Pass |
| 200 | 50 | R$ 100,00 | ✅ Pass |
| 0 | 20 | Erro: preço > 0 | ✅ Pass |
| 100 | 150 | Erro: desconto ≤ 100 | ✅ Pass |
| (vazio) | 20 | Erro: preencher campos | ✅ Pass |

---

## 🎯 Desafios Superados

Durante o desenvolvimento, foram superados os seguintes desafios:

1. **Validação robusta** de inputs do usuário
2. **Formatação de moeda** seguindo padrão brasileiro
3. **Layout responsivo** sem frameworks CSS
4. **Conversão de tipos** (string para número)
5. **Feedback visual** claro para o usuário

---

## 🚀 Melhorias Futuras

- [ ] Mostrar valor economizado em destaque
- [ ] Histórico de cálculos
- [ ] Salvar no LocalStorage
- [ ] Modo escuro (dark mode)
- [ ] Suporte a múltiplas moedas
- [ ] PWA (Progressive Web App)
- [ ] Testes automatizados

---

## 📖 Aprendizados

Este projeto foi desenvolvido como exercício prático para consolidar conhecimentos em:

- JavaScript ES6 moderno
- CSS Flexbox para layouts responsivos
- Validação de dados no front-end
- Boas práticas de UX/UI
- Versionamento com Git e GitHub

---

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abrir um Pull Request

---

## ⭐ Mostre seu Apoio

Se este projeto te ajudou, deixe uma ⭐ no repositório!

---

<div align="center">
  
**Desenvolvido por [Alberto Luiz dos Santos](https://github.com/alberto2santos)**

</div>
