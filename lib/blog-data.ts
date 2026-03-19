export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: string
  category: "Em Andamento" | "Entrega" | "Dicas" | "Novidades"
  author: string
}

export const blogPosts: BlogPost[] = [
  {
    id: "obra-residencia-alphaville",
    title: "Início da Obra: Residência Alphaville",
    excerpt:
      "Acompanhe o início de mais um projeto exclusivo no Alphaville. Uma residência de 520m² com design contemporâneo e recursos de última geração.",
    content: `
## O Projeto

Estamos empolgados em anunciar o início de mais um projeto exclusivo no condomínio Alphaville. Esta residência de 520m² representa o que há de mais moderno em construção residencial de alto padrão.

### Características Principais

- **Área Total**: 520m² de construção
- **Terreno**: 1.200m²
- **Quartos**: 5 suítes
- **Vagas**: 4 vagas de garagem
- **Piscina**: Infinity com borda infinita

### Etapa Atual

Nesta primeira fase, estamos trabalhando na:

1. Preparação do terreno
2. Fundação profunda
3. Instalações hidráulicas subterrâneas
4. Estrutura inicial

### Prazo de Entrega

O projeto tem previsão de entrega para dezembro de 2024, mantendo nosso compromisso de pontualidade e qualidade.

### Próximos Passos

Nas próximas semanas, iniciaremos a estrutura em concreto armado e as instalações elétricas principais. Acompanhe nosso blog para atualizações semanais sobre o progresso desta obra.
    `,
    date: "15 Mar 2024",
    readTime: "3 min",
    category: "Em Andamento",
    author: "Equipe Zenitt",
  },
  {
    id: "acabamentos-alto-padrao",
    title: "A Importância dos Acabamentos de Alto Padrão",
    excerpt:
      "Descubra como a escolha dos materiais de acabamento impacta diretamente na durabilidade, estética e valorização do seu imóvel.",
    content: `
## Por Que Investir em Acabamentos de Qualidade?

Os acabamentos representam muito mais do que a aparência final de uma construção. Eles são fundamentais para a durabilidade, funcionalidade e valorização do imóvel.

### Durabilidade

Materiais de alta qualidade resistem melhor ao desgaste do tempo:

- **Porcelanatos premium** mantêm a aparência por décadas
- **Metais nobres** não oxidam ou mancham
- **Pedras naturais** ganham mais beleza com o tempo

### Valorização do Imóvel

Um imóvel com acabamentos de alto padrão pode valer até 40% mais que construções similares com acabamentos convencionais. Este é um investimento que se paga ao longo do tempo.

### Nossa Expertise

Na Zenitt, trabalhamos apenas com os melhores fornecedores e materiais:

1. **Mármores e granitos** de jazidas certificadas
2. **Louças sanitárias** de marcas internacionais
3. **Metais** com garantia estendida
4. **Esquadrias** de alumínio anodizado ou madeira nobre

### Conclusão

Investir em acabamentos de qualidade não é um gasto, mas sim um investimento inteligente que garante conforto, beleza e valorização patrimonial.
    `,
    date: "10 Mar 2024",
    readTime: "5 min",
    category: "Dicas",
    author: "Equipe Zenitt",
  },
  {
    id: "entrega-casa-jardins",
    title: "Entrega Concluída: Casa Jardins",
    excerpt:
      "Celebramos a entrega de mais um projeto extraordinário. Conheça os detalhes desta residência moderna no coração dos Jardins.",
    content: `
## Projeto Finalizado com Sucesso

É com grande satisfação que anunciamos a entrega da Casa Jardins, mais um projeto executado pela Zenitt com excelência e dentro do prazo estabelecido.

### Sobre o Projeto

Esta residência de 380m² foi projetada para uma família que buscava modernidade e conforto em uma das regiões mais nobres de São Paulo.

### Destaques da Construção

- **Arquitetura**: Linhas contemporâneas com fachada em concreto aparente
- **Iluminação**: Projeto luminotécnico com automação completa
- **Sustentabilidade**: Painéis solares e reaproveitamento de água pluvial
- **Paisagismo**: Jardim vertical e espécies nativas

### Desafios Superados

O terreno de esquina exigiu soluções criativas para:

1. Aproveitamento máximo da iluminação natural
2. Privacidade sem comprometer a estética
3. Integração entre áreas internas e externas

### Depoimento do Cliente

> "A Zenitt superou nossas expectativas em todos os aspectos. A casa ficou exatamente como imaginamos, e o acompanhamento durante toda a obra foi impecável." - Ricardo M., proprietário

### Próximos Projetos

Com esta entrega, reafirmamos nosso compromisso com a excelência e já iniciamos novos projetos que serão divulgados em breve.
    `,
    date: "05 Mar 2024",
    readTime: "4 min",
    category: "Entrega",
    author: "Equipe Zenitt",
  },
  {
    id: "fundacao-profunda-quando-usar",
    title: "Fundação Profunda: Quando e Por Que Utilizar",
    excerpt:
      "Entenda a importância da fundação correta e quando optar por fundações profundas para garantir a segurança estrutural.",
    content: `
## A Base de Toda Construção

A fundação é literalmente a base de qualquer construção. Escolher o tipo correto de fundação é crucial para a segurança e durabilidade da edificação.

### Tipos de Fundação

Existem dois grandes grupos de fundações:

1. **Fundações Rasas**
   - Sapatas isoladas
   - Sapatas corridas
   - Radier

2. **Fundações Profundas**
   - Estacas
   - Tubulões
   - Caixões

### Quando Usar Fundação Profunda?

A fundação profunda é indicada quando:

- O solo superficial não possui capacidade de suporte adequada
- O nível do lençol freático é elevado
- A estrutura exige cargas muito elevadas
- Há necessidade de atravessar camadas de solo instável

### Nossa Abordagem

Na Zenitt, sempre realizamos:

1. **Sondagem completa** do terreno
2. **Análise geotécnica** detalhada
3. **Projeto estrutural** específico
4. **Acompanhamento técnico** durante a execução

### Segurança em Primeiro Lugar

Não economizamos na fundação. Um investimento adequado nesta etapa evita problemas graves como:

- Trincas estruturais
- Recalques diferenciais
- Infiltrações
- Comprometimento da segurança

A fundação correta é sinônimo de tranquilidade para toda a vida útil da edificação.
    `,
    date: "28 Fev 2024",
    readTime: "6 min",
    category: "Dicas",
    author: "Equipe Zenitt",
  },
  {
    id: "automacao-residencial-tendencias",
    title: "Automação Residencial: Tendências para 2024",
    excerpt:
      "Conheça as principais tendências em automação residencial e como integrá-las ao seu projeto de construção.",
    content: `
## O Futuro da Moradia

A automação residencial deixou de ser luxo e se tornou uma necessidade para quem busca conforto, segurança e eficiência energética.

### Principais Tendências

#### 1. Assistentes de Voz Integrados

Os assistentes virtuais agora controlam:
- Iluminação
- Climatização
- Cortinas e persianas
- Sistemas de segurança

#### 2. Eficiência Energética

Sistemas inteligentes que otimizam:
- Consumo de energia elétrica
- Uso de água
- Climatização por zonas
- Aproveitamento de luz natural

#### 3. Segurança Avançada

Novos recursos incluem:
- Reconhecimento facial
- Câmeras com IA
- Fechaduras biométricas
- Monitoramento remoto

### Integrando na Construção

É fundamental planejar a automação desde o projeto:

1. **Infraestrutura** de cabeamento adequada
2. **Pontos de energia** estratégicos
3. **Central de automação** bem localizada
4. **Rede Wi-Fi** dimensionada

### Nossa Expertise

Na Zenitt, trabalhamos com os melhores integradores do mercado, garantindo que sua casa esteja preparada para o presente e o futuro da tecnologia residencial.
    `,
    date: "20 Fev 2024",
    readTime: "5 min",
    category: "Novidades",
    author: "Equipe Zenitt",
  },
  {
    id: "sustentabilidade-construcao-civil",
    title: "Sustentabilidade na Construção Civil",
    excerpt:
      "Como adotar práticas sustentáveis sem comprometer a qualidade ou o orçamento do seu projeto de construção.",
    content: `
## Construindo um Futuro Melhor

A construção sustentável não é apenas uma tendência, mas uma responsabilidade de todos os profissionais do setor.

### Práticas Sustentáveis

#### Gestão de Resíduos

- Separação e reciclagem de materiais
- Destinação correta de entulho
- Reaproveitamento de sobras

#### Eficiência Hídrica

- Sistemas de captação de água pluvial
- Reuso de água cinza
- Equipamentos economizadores

#### Eficiência Energética

- Painéis solares
- Iluminação LED
- Isolamento térmico eficiente
- Ventilação natural planejada

### Materiais Sustentáveis

Priorizamos o uso de:

1. **Madeira certificada** (FSC)
2. **Tintas** sem compostos tóxicos
3. **Concreto** com agregados reciclados
4. **Materiais locais** para reduzir transporte

### Custo-Benefício

Práticas sustentáveis podem aumentar o investimento inicial em 5-10%, mas geram economia de:

- 30% em energia elétrica
- 40% em consumo de água
- Valorização de até 20% do imóvel

### Nosso Compromisso

A Zenitt está comprometida com a sustentabilidade em todas as obras, buscando sempre o equilíbrio entre qualidade, custo e responsabilidade ambiental.
    `,
    date: "15 Fev 2024",
    readTime: "5 min",
    category: "Dicas",
    author: "Equipe Zenitt",
  },
]

export function getBlogPost(id: string): BlogPost | undefined {
  return blogPosts.find((post) => post.id === id)
}

export function getRecentPosts(limit: number = 3): BlogPost[] {
  return blogPosts.slice(0, limit)
}
