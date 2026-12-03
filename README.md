# TamAIgotchi Alpha
Protótipo pessoal e não oficial, sem afiliação com Pokémon ou Tamagotchi. Modelos 3D procedurais originais feitos com formas geométricas, sem assets baixados dos jogos.

Node.js 22.12+ e npm. Execute `npm ci`, `npm run dev` e abra o URL exibido. `npm test` verifica a lógica de cuidado e `npm run build` gera `dist/` para Vercel (preset Vite).

Escolha Pikachu, Bulbasaur ou Charmander. Cada um começa com as barras em 50. Toque ou arraste a fruta até o personagem para alimentar, passe o dedo por cima dele ou use o botão do coração para carinho, use a lua para uma soneca e a cruz para remédio. Os estados são separados por personagem, salvos localmente no aparelho. O modo de movimento reduzido segue a preferência do sistema.

A próxima etapa, ainda não implementada, é dar uma especialidade a cada personagem (por exemplo, indicação de filmes) e integrar um provedor de IA por um backend. Nunca incluir chaves no navegador, em variáveis VITE_ ou em commits.
