import heroCake from "./imagens/gabi11.png";
import gabi8 from "./imagens/gabi8.png";
import gabi6 from "./imagens/gabi6.png";
import gabi7 from "./imagens/gabi7.png";
import gabi9 from "./imagens/gabi9.png";
import fruitTart from "./assets/images/gourmet_fruit_tart_1781547223939.jpg";
import gabi1 from "./imagens/gabi1.png";
import brigadeiros from "./assets/images/gourmet_brigadeiros_1781547238051.jpg";
import partyKit from "./assets/images/gourmet_party_kit_1781547252062.jpg";

import { MenuItem, ReviewItem, GalleryItem, DifferentialItem } from "./types";

export const IMAGES = {
  heroCake,
  fruitTart,
  brigadeiros,
  partyKit,
};

export const MENU_ITEMS: MenuItem[] = [
  // Bolos (Cakes)
  {
    id: "b1",
    name: "Ninho premium com Frutas Vermelhas",
    description: "Massa chiffon fofinha umedecida com calda aromática de baunilha, recheio cremoso de Leite Ninho e geleia artesanal de morangos, amoras e framboesas.",
    price: "R$ 110,00 / kg",
    category: "bolos",
    image: heroCake,
    isPopular: true,
    tag: "O Mais Pedido"
  },
  {
    id: "b2",
    name: "Red Velvet Sublime com Flores",
    description: "Massa aveludada cor vermelha intensa de cacau fino, recheada com frosting super cremoso de cream cheese e notas cítricas de limão siciliano.",
    price: "R$ 125,00 / kg",
    category: "bolos",
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c13636?q=80&w=600&auto=format&fit=crop",
    tag: "Artesanal"
  },
  {
    id: "b3",
    name: "Duo Noir Belga",
    description: "Para os amantes de cacau extra. Massa de chocolate belga Black recheada com ganache de chocolate 70% e mousse de chocolate ao leite suave.",
    price: "R$ 115,00 / kg",
    category: "bolos",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop"
  },

  // Tortas (Pies)
  {
    id: "t1",
    name: "Tartelette de Frutas Gold",
    description: "Base de pâte sablée crocante, creme de confeiteiro aveludado com fava de baunilha de Madagascar, decorado com morangos frescos caramelizados e toque de ouro comestível.",
    price: "R$ 95,00 (Inteira)",
    category: "tortas",
    image: fruitTart,
    isPopular: true,
    tag: "Visual Incrível"
  },
  {
    id: "t2",
    name: "Torta de Limão Siciliano Brûlée",
    description: "Massa crocante salpicada com raspas de limão, creme cítrico sedoso com limão siciliano puro e merengue suíço perfeitamente maçaricado ao centro.",
    price: "R$ 85,00 (Inteira)",
    category: "tortas",
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "t3",
    name: "Banoffee Royale",
    description: "Base crocante de biscoitos finos amanteigados, doce de leite artesanal cozido lentamente, bananas perfeitamente fatiadas e chantilly especial salpicado com canela.",
    price: "R$ 90,00 (Inteira)",
    category: "tortas",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=600&auto=format&fit=crop"
  },

  // Doces (Sweets)
  {
    id: "d1",
    name: "Coleção Trufas & Brigadeiros Deluxe",
    description: "Uma seleção requintada de brigadeiros gourmet enrolados com flakes de chocolate belga Callebaute, trufas francesas recheadas e doces finos decorados.",
    price: "R$ 180,00 (Cento)",
    category: "doces",
    image: brigadeiros,
    isPopular: true,
    tag: "Mais Vendido"
  },
  {
    id: "d2",
    name: "Macarons Parisienses d'Or",
    description: "Merengue de amêndoas aerado e com miolo macio nos sabores Frutas Vermelhas, Pistache com Mel, e Chocolate de Origem, finalizados com pó de ouro.",
    price: "R$ 80,00 (Caixa c/ 10)",
    category: "doces",
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=600&auto=format&fit=crop",
    tag: "França em Itapetininga"
  },
  {
    id: "d3",
    name: "Camafeu de Nozes Nobres",
    description: "Doce delicado de nozes selecionadas moídas com creme de leite fresco, banhado em glacê de açúcar premium e coroado com meia noz dourada.",
    price: "R$ 200,00 (Cento)",
    category: "doces",
    image: "https://images.unsplash.com/photo-1548907040-4d42b52145ca?q=80&w=600&auto=format&fit=crop"
  },

  // Sobremesas (Desserts)
  {
    id: "s1",
    name: "Verrine Tiramisu de Pistache",
    description: "Camadas alternadas de biscoito champagne umedecido em café arábica especial, creme cremoso de queijo mascarpone e pasta praliné pura de pistache caramelizado.",
    price: "R$ 24,00 (Unid)",
    category: "sobremesas",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=600&auto=format&fit=crop",
    tag: "Exclusivo"
  },
  {
    id: "s2",
    name: "Cheesecake New York New York",
    description: "Massa crocante, creme denso de cream cheese assado lentamente, coberto por calda premium encorpada de frutas vermelhas colhidas na serra.",
    price: "R$ 22,00 (Fatia)",
    category: "sobremesas",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=600&auto=format&fit=crop"
  },

  // Kits Festa (Party Kits)
  {
    id: "k1",
    name: "Kit Comemoração Petit",
    description: "Pequenos momentos se tornam eternos. 1 Bolo artesanal de 1,5kg, 30 brigadeiros gourmet l'or e 10 macarons temáticos na caixa de presente com visor cristal.",
    price: "R$ 280,00",
    category: "kits",
    image: partyKit,
    isPopular: true,
    tag: "Presente Perfeito"
  },
  {
    id: "k2",
    name: "Combo Celebração Gabi d'Or",
    description: "Para festas deslumbrantes. 1 Bolo Real de 3kg, Torta inteira Lemon Brûlée, 100 brigadeiros premium sortidos e 20 verrines individuais decorados à mão.",
    price: "R$ 650,00",
    category: "kits",
    image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=600&auto=format&fit=crop"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Bolo de Casamento Escultural",
    category: "Casamentos",
    image: gabi8,
    colsSpan: "md:col-span-2",
    rowsSpan: "md:row-span-2"
  },
  {
    id: "g2",
    title: "Torta de Morangos Glaceados",
    category: "Sobremesas Finas",
    image: gabi1,
    colsSpan: "md:col-span-1",
    rowsSpan: "md:row-span-1"
  },
  {
    id: "g3",
    title: "Macarons de Lavanda e Pistache",
    category: "Coleção Paris",
    image: gabi6,
    colsSpan: "md:col-span-1",
    rowsSpan: "md:row-span-2"
  },
  {
    id: "g4",
    title: "Brigadeiros com Escamas Belgas",
    category: "Linha Gourmet",
    image: gabi7,
    colsSpan: "md:col-span-1",
    rowsSpan: "md:row-span-1"
  },
  {
    id: "g5",
    title: "Caixa de Cupcakes Decorativos",
    category: "Eventos & Kits",
    image: partyKit,
    colsSpan: "md:col-span-2",
    rowsSpan: "md:row-span-1"
  },
  {
    id: "g6",
    title: "Cheesecake de Mirtilos Silvestres",
    category: "Sobremesas Geladas",
    image: gabi9,
    colsSpan: "md:col-span-1",
    rowsSpan: "md:row-span-1"
  }
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    name: "Mariana Alvarenga",
    rating: 5,
    comment: "Simplesmente espetacular! O bolo de Ninho com Frutas Vermelhas foi o sucesso do meu aniversário. Todo mundo elogiou a massa molhadinha e o sabor equilibrado, nada excessivamente doce.",
    date: "Há 1 semana",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "r2",
    name: "Carlos Eduardo Santos",
    rating: 5,
    comment: "Melhor doceria de Itapetininga sem dúvidas! Os brigadeiros belgas derretem na boca de tão cremosos. Se você quer impressionar em um evento, recomendo encomendar o Kit Comemoração.",
    date: "Há 3 dias",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "r3",
    name: "Beatriz Oliveira",
    rating: 5,
    comment: "A Torta de Limão Brûlée é uma obra de arte, o sabor cítrico com o creme de baunilha é perfeito. O atendimento de retirada na porta é super rápido e tudo vem impecável e fresquinho.",
    date: "Há 2 semanas",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "r4",
    name: "Leonardo Albuquerque",
    rating: 5,
    comment: "Encomendei os macarons para o chá de bebê da minha filha e eles roubaram a cena. Visual fofíssimo, crocantes por fora e puxentos por dentro. Nota dez tanto para os doces quanto para a entrega!",
    date: "Há 5 dias",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
  }
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: "df1",
    title: "Ingredientes Selecionados",
    description: "Usamos callets de chocolate belga, manteiga de altíssima qualidade, morangos frescos e fava de baunilha de verdade. Nenhum aromatizante artificial.",
    iconName: "Sparkles"
  },
  {
    id: "df2",
    title: "Produção Artesanal",
    description: "Cada doce é preparado artesanalmente em pequenos lotes pela própria Gabi e sua equipe dedicada, garantindo zelo absoluto no acabamento e na receita.",
    iconName: "Heart"
  },
  {
    id: "df3",
    title: "Atendimento Exclusivo",
    description: "Planejamos os sabores e quantidades ideais para seu casamento, bodas ou evento doméstico com cuidado especial pelo WhatsApp e atendimento prestativo.",
    iconName: "MessageCircleHeart"
  },
  {
    id: "df4",
    title: "Produtos Frescos Diariamente",
    description: "Não congelamos bases. Suas tortas e bolos são montados no dia do seu pedido para manter a crocância da massa e o sabor original dos cremes intactos.",
    iconName: "Clock"
  },
  {
    id: "df5",
    title: "Qualidade Garantida",
    description: "Dedicamos técnicas francesas de confeitaria de alta precisão aliadas ao aconchego das receitas afetivas tradicionais que encantam gerações.",
    iconName: "Award"
  },
  {
    id: "df6",
    title: "Entrega Segura",
    description: "Contamos com serviço de entrega refrigerada especial em Itapetininga e região, trazendo o doce perfeitamente estável e montado à sua mesa ou salão.",
    iconName: "Truck"
  }
];
