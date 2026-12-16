# Academia Corpo Livre Fitness

Site da **Academia Corpo Livre Fitness**, academia de musculação no bairro São José, em Guarabira (PB).

**No ar:** https://corpo-livre-fitness.vercel.app

![O topo do site: CORPO LIVRE em letras gigantes, com uma anilha 3D no lugar do último O](docs/telas/01-hero.jpg)

## A ideia

Uma peça só, de borracha preta e brilhante, atravessa a página inteira e **muda de forma a cada seção**. No topo, ela é a anilha que ocupa o lugar do "O" de CORPO. Ao rolar, ela sai do título, vira halter, cronômetro, kettlebell, bola, cadeado aberto e, no rodapé, volta a ser a anilha e pousa no "O" do nome. O site começa e termina com a mesma imagem.

A peça não é um modelo 3D nem um vídeo. Cada forma é uma função matemática (um campo de distância) desenhada ao vivo por um shader WebGL próprio. Trocar de forma é misturar duas funções, por isso a anilha "derrete" e vira halter sem emenda. O site inteiro pesa menos de 1 MB.

## Telas

| | |
|---|---|
| ![Manifesto em faixa limão, com a anilha como letra capitular](docs/telas/02-manifesto.jpg) | ![Cena da musculação: 01 FORÇA, com a peça virando halter](docs/telas/03-musculacao.jpg) |
| **Manifesto.** As palavras acendem uma a uma conforme a página rola. | **Musculação.** A tela fica presa por três passos (Força, Cedo, Noite), e a peça troca de forma em cada um. |
| ![A casa por dentro: três fotos da academia e os números](docs/telas/04-a-casa.jpg) | ![O plano mensal de 60 reais em cartão limão, com um cadeado aberto em 3D](docs/telas/05-plano.jpg) |
| **A casa.** Fotos do espaço e os números: abre às 5h, 15 h por dia, 6 dias por semana. | **Plano.** Mensal de R$ 60, com o cadeado aberto ao lado. |
| ![Grade de horários em abas, com um cronômetro em 3D](docs/telas/06-horarios.jpg) | ![Rodapé limão com CORP gigante e a anilha pousando no O](docs/telas/07-rodape.jpg) |
| **Horários.** Abas por dia (clique, toque ou setas do teclado). Abre no dia de hoje. | **Rodapé.** Endereço, horário e contatos. A anilha pousa no "O" de CORPO. |

### No celular

<p>
  <img src="docs/telas/08-celular-hero.jpg" width="250" alt="Topo no celular, com a barra de supino feita de partículas">
  <img src="docs/telas/09-celular-musculacao.jpg" width="250" alt="Cena da musculação no celular, em coluna">
  <img src="docs/telas/10-celular-rodape.jpg" width="250" alt="Formulário e rodapé no celular">
</p>

No celular, o título fica em duas linhas, a cena da musculação vira uma coluna e, abaixo dos botões do topo, uma **barra de supino feita de partículas** se monta sozinha. Nada rola para o lado em nenhum tamanho de tela.

## O que tem no site

- **Peça 3D que viaja pela página.** A posição segue a rolagem e a forma muda com o tempo, com mola, então ela nunca fica parada numa forma pela metade. Ela se inclina na direção do mouse.
- **Barra de supino de partículas** (canvas 2D). As partículas começam juntas numa bolinha escura, se abrem em redemoinho e montam a barra. Depois desviam do mouse.
- **Rolagem suave** no computador (Lenis), com limite de velocidade. No celular, a rolagem é a do próprio aparelho.
- **Formulário que abre o WhatsApp** com a mensagem pronta: nome, telefone com máscara e período preferido.
- **Acessibilidade.** Foco de teclado visível em tudo, a peça é decorativa para leitores de tela e quem pede menos movimento ao sistema recebe o site sem animações longas.
- **Sem WebGL ou sem JavaScript**, a página aparece inteira, com um anel desenhado no lugar da peça.

## Tecnologia

- [Vite](https://vite.dev), com HTML, CSS e JavaScript puros, sem framework.
- Shader WebGL2 próprio, com traçado de raios em campos de distância. Nenhuma biblioteca de 3D.
- [Lenis](https://lenis.darkroom.engineering) para a rolagem suave.
- Fontes [Big Shoulders Stencil](https://fontsource.org/fonts/big-shoulders-stencil) e [Geist](https://fontsource.org/fonts/geist), pelo Fontsource.
- Hospedagem na [Vercel](https://vercel.com).

## Rodar no computador

Precisa do [Node.js](https://nodejs.org) 20 ou mais novo.

```bash
npm install
npm run dev       # abre em http://localhost:5173
npm run build     # gera o site final na pasta dist/
npm run preview   # mostra a versão final
```

## Onde mudar cada coisa

| o quê | onde |
|---|---|
| Textos de cada seção | `src/sections/<seção>.html` |
| WhatsApp e grade de horários | `src/config.js` |
| Cores (o limão da marca é `--limao`) | `src/styles/tokens.css` e `src/styles/faixas.css` |
| Fotos da academia | `public/fotos/` (`salao.webp`, `peso-livre.webp`, `tatame.webp`) |
| Formas da peça 3D | `src/gl/formas.js` e o `data-forma` de cada vaga no HTML |
| Barra de partículas do topo | `src/motion/supino.js` |

`laboratorio.html` é uma página de trabalho (fora do site final) que mostra todas as formas da peça lado a lado.

## Publicar uma atualização

```bash
npx vercel deploy --prod
```

---

Feito a partir do modelo Kilo, uma landing page de academia com peça 3D em shader, adaptado para a Corpo Livre.
