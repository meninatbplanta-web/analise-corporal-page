import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, Award, Zap, Heart, Brain, Eye, Ear, Lightbulb, BookOpen, Trophy } from "lucide-react";

interface CompletedSection {
  [key: string]: boolean;
}

export default function CoursePage() {
  const [completedSections, setCompletedSections] = useState<CompletedSection>({});
  const [userPoints, setUserPoints] = useState(0);
  const [badges, setBadges] = useState<string[]>([]);
  const [expandedExercise, setExpandedExercise] = useState<string | null>(null);

  const totalSections = 8;
  const completedCount = Object.values(completedSections).filter(Boolean).length;
  const progressPercentage = (completedCount / totalSections) * 100;

  const toggleSection = (sectionId: string) => {
    setCompletedSections((prev) => {
      const newState = { ...prev, [sectionId]: !prev[sectionId] };
      if (!prev[sectionId]) {
        setUserPoints((p) => p + 50);
        checkBadges(newState);
      } else {
        setUserPoints((p) => Math.max(0, p - 50));
      }
      return newState;
    });
  };

  const checkBadges = (sections: CompletedSection) => {
    const newBadges = [...badges];
    const completedCount = Object.values(sections).filter(Boolean).length;

    if (completedCount >= 3 && !newBadges.includes("iniciante")) {
      newBadges.push("iniciante");
    }
    if (completedCount >= 6 && !newBadges.includes("explorador")) {
      newBadges.push("explorador");
    }
    if (completedCount === 8 && !newBadges.includes("mestre")) {
      newBadges.push("mestre");
    }

    setBadges(newBadges);
  };

  const badgeConfig = {
    iniciante: { icon: "🌱", label: "Iniciante", color: "bg-green-100 text-green-800" },
    explorador: { icon: "🔍", label: "Explorador", color: "bg-blue-100 text-blue-800" },
    mestre: { icon: "👑", label: "Mestre", color: "bg-purple-100 text-purple-800" },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Terapeuta Analista Corporal</h1>
              <p className="text-slate-600 mt-1">Aula 1: Fundamentos da Análise Corporal</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-3 justify-end mb-2">
                <Trophy className="w-6 h-6 text-amber-500" />
                <span className="text-2xl font-bold text-slate-900">{userPoints}</span>
                <span className="text-sm text-slate-600">pontos</span>
              </div>
              <div className="flex gap-2">
                {badges.map((badge) => (
                  <div key={badge} className={`px-3 py-1 rounded-full text-sm font-medium ${badgeConfig[badge as keyof typeof badgeConfig].color}`}>
                    {badgeConfig[badge as keyof typeof badgeConfig].icon} {badgeConfig[badge as keyof typeof badgeConfig].label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-slate-700">Progresso da Aula</span>
              <span className="text-sm text-slate-600">{completedCount} de {totalSections} seções</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Introduction Section */}
        <section className="mb-12">
          <Card className="border-0 shadow-lg bg-white">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
              <div className="flex items-start gap-3">
                <Heart className="w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <CardTitle className="text-2xl">O Início da Sua Jornada</CardTitle>
                  <CardDescription className="text-blue-100 mt-2">
                    Bem-vindo à descoberta do universo da Análise Corporal
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-slate-700 leading-relaxed mb-4">
                A primeira e mais transformadora lição que você aprendeu é que a habilidade de ler o corpo humano não é um dom místico restrito a poucos, mas sim uma ferramenta poderosa que pode ser treinada por qualquer pessoa.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Ao dominar estes fundamentos, você começará a decifrar as histórias que cada corpo conta, mesmo quando a boca se cala. Vamos explorar juntos o propósito fundamental que move um analista corporal.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Main Content Tabs */}
        <Tabs defaultValue="proposito" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white border border-slate-200">
            <TabsTrigger value="proposito">Propósito</TabsTrigger>
            <TabsTrigger value="principios">Princípios</TabsTrigger>
            <TabsTrigger value="pilares">Pilares</TabsTrigger>
            <TabsTrigger value="sinais">Sinais</TabsTrigger>
          </TabsList>

          {/* Propósito Tab */}
          <TabsContent value="proposito" className="space-y-6">
            {/* Three Paths Card */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-t-lg">
                <div className="flex items-start gap-3">
                  <Zap className="w-6 h-6 mt-1 flex-shrink-0" />
                  <div>
                    <CardTitle className="text-2xl">Os Três Caminhos da Análise Corporal</CardTitle>
                    <CardDescription className="text-emerald-100">
                      Três benefícios transformadores que aguardam você
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    {
                      id: "curar",
                      title: "Se Curar",
                      icon: "💚",
                      description: "Olhe para dentro e compreenda a origem das suas próprias dores, tanto físicas quanto emocionais. Uma ferramenta de autoconhecimento que traz clareza sobre seus padrões.",
                    },
                    {
                      id: "ajudar",
                      title: "Ajudar Pessoas",
                      icon: "🤝",
                      description: "Torne-se um ponto de apoio genuíno para familiares, amigos ou clientes. Sua capacidade de escuta se aprofunda, permitindo um acolhimento que realmente enxerga o outro.",
                    },
                    {
                      id: "remunerado",
                      title: "Ser Remunerado",
                      icon: "💼",
                      description: "Transforme o conhecimento em uma profissão com alma. Posicione-se como um profissional diferenciado e essencial no mercado atual.",
                    },
                  ].map((path) => (
                    <Card key={path.id} className="border-2 border-slate-200 hover:border-emerald-400 transition-colors cursor-pointer" onClick={() => toggleSection(path.id)}>
                      <CardHeader>
                        <div className="text-3xl mb-2">{path.icon}</div>
                        <CardTitle className="text-lg">{path.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-slate-600 mb-3">{path.description}</p>
                        <Button
                          size="sm"
                          variant={completedSections[path.id] ? "default" : "outline"}
                          className="w-full"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSection(path.id);
                          }}
                        >
                          {completedSections[path.id] ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 mr-2" />
                              Compreendido
                            </>
                          ) : (
                            "Marcar como completo"
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Princípios Tab */}
          <TabsContent value="principios" className="space-y-6">
            {/* Core Principle */}
            <Card className="border-0 shadow-lg border-l-4 border-l-red-500">
              <CardHeader className="bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-t-lg">
                <div className="flex items-start gap-3">
                  <Brain className="w-6 h-6 mt-1 flex-shrink-0" />
                  <div>
                    <CardTitle className="text-2xl">O Princípio Fundamental</CardTitle>
                    <CardDescription className="text-red-100">O Corpo Nunca Mente</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded mb-6">
                  <p className="text-red-900 font-semibold italic">"O corpo é um repositório sagrado e fiel de todas as nossas experiências de vida."</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">O Mapa Vivo das Emoções</h3>
                    <p className="text-slate-700">
                      Seu corpo é um mapa vivo de sua jornada emocional. Muito antes do seu nascimento, ele já estava sendo moldado não apenas pelo DNA, mas também pelas experiências emocionais vividas no útero. Tudo o que você viveu, sentiu e reprimiu está impresso em sua postura, em suas tensões e até na sua forma de respirar.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-3">As Sete Dores Existenciais</h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {["Rejeição", "Abandono", "Manipulação", "Humilhação", "Troca", "Traição", "Exclusão"].map((dor) => (
                        <div key={dor} className="flex items-center gap-2 p-3 bg-slate-100 rounded-lg">
                          <span className="text-red-500">●</span>
                          <span className="text-slate-700">{dor}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full mt-6"
                  size="lg"
                  variant={completedSections["principios"] ? "default" : "outline"}
                  onClick={() => toggleSection("principios")}
                >
                  {completedSections["principios"] ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Compreendido
                    </>
                  ) : (
                    "Marcar como completo"
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Pilares Tab */}
          <TabsContent value="pilares" className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-t-lg">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-6 h-6 mt-1 flex-shrink-0" />
                  <div>
                    <CardTitle className="text-2xl">Os Três Pilares da Prática</CardTitle>
                    <CardDescription className="text-amber-100">
                      Como começar a ler o corpo com método e clareza
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {[
                    {
                      id: "observacao",
                      icon: "👀",
                      title: "Observação Atenta",
                      description: "Reparar em pequenos detalhes: mãos inquietas, olhos distantes, ombros curvados. A verdadeira observação vai além do óbvio.",
                      reflection: "Durante sua última conversa importante, que pequenos detalhes você notou no corpo da outra pessoa?",
                    },
                    {
                      id: "escuta",
                      icon: "🎧",
                      title: "Escuta Profunda",
                      description: "O corpo fala, mas é preciso aprender a ouvir o que está por trás do gesto. Conectar-se com a mensagem emocional.",
                      reflection: "Pense em uma situação em que as palavras diziam uma coisa, mas você sentiu que havia outra mensagem.",
                    },
                    {
                      id: "interpretacao",
                      icon: "🧠",
                      title: "Interpretação Consciente",
                      description: "Conectar sinais físicos às emoções, sem julgamentos. Baseada nos 3 C's: Coerência, Congruência e Conjunto de Sinais.",
                      reflection: "Como a análise dos 3 C's pode evitar que você tire conclusões precipitadas sobre o que observa?",
                    },
                  ].map((pilar) => (
                    <Card key={pilar.id} className="border-2 border-slate-200">
                      <CardHeader className="pb-3">
                        <div className="flex items-start gap-3">
                          <span className="text-3xl">{pilar.icon}</span>
                          <div className="flex-1">
                            <CardTitle className="text-lg">{pilar.title}</CardTitle>
                            <p className="text-sm text-slate-600 mt-1">{pilar.description}</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-blue-50 p-3 rounded-lg mb-3">
                          <p className="text-sm text-blue-900">
                            <span className="font-semibold">Ponto de Reflexão:</span> {pilar.reflection}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant={completedSections[pilar.id] ? "default" : "outline"}
                          className="w-full"
                          onClick={() => toggleSection(pilar.id)}
                        >
                          {completedSections[pilar.id] ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 mr-2" />
                              Compreendido
                            </>
                          ) : (
                            "Marcar como completo"
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sinais Tab */}
          <TabsContent value="sinais" className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-t-lg">
                <div className="flex items-start gap-3">
                  <Eye className="w-6 h-6 mt-1 flex-shrink-0" />
                  <div>
                    <CardTitle className="text-2xl">Decifrando os Primeiros Sinais</CardTitle>
                    <CardDescription className="text-indigo-100">
                      A linguagem não verbal do corpo
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  {/* Postura Table */}
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-4">Como as Dores se Revelam na Postura ao Sentar</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-slate-100 border-b-2 border-slate-300">
                            <th className="text-left p-3 font-semibold text-slate-900">Dor Existencial</th>
                            <th className="text-left p-3 font-semibold text-slate-900">Como a Pessoa Tende a se Sentar</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            {
                              dor: "Rejeição",
                              postura: "Recolhe os pés para baixo da cadeira, buscando o mínimo contato com o solo.",
                            },
                            {
                              dor: "Abandono",
                              postura: "Senta de maneira relaxada, 'escarrapachada', buscando conforto e preenchendo o vazio.",
                            },
                            {
                              dor: "Manipulação",
                              postura: "Ocupa mais espaço, com braços esticados, demonstrando controle e domínio.",
                            },
                            {
                              dor: "Humilhação",
                              postura: "Senta de forma 'apertada', recolhida, com ombros curvados, transmitindo desconforto.",
                            },
                            {
                              dor: "Troca, Traição e Exclusão",
                              postura: "Senta de forma reta, equilibrada, comedida, demonstrando necessidade de perfeição.",
                            },
                          ].map((item, idx) => (
                            <tr key={idx} className="border-b border-slate-200 hover:bg-slate-50">
                              <td className="p-3 font-medium text-slate-900">{item.dor}</td>
                              <td className="p-3 text-slate-700">{item.postura}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Key Observation Points */}
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-4">Pontos-Chave de Observação no Dia a Dia</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {[
                        {
                          title: "Olhos",
                          description: "A direção do olhar é um dos indicadores mais honestos. A fuga do olhar frequentemente sinaliza medo, vergonha ou insegurança.",
                        },
                        {
                          title: "Mãos",
                          description: "Mãos abertas e relaxadas comunicam abertura e confiança. Mãos fechadas podem indicar defesa e ansiedade.",
                        },
                        {
                          title: "Postura",
                          description: "Ombros caídos podem expressar tristeza ou sobrecarga. Um peito aberto comunica autoconfiança e coragem.",
                        },
                        {
                          title: "Respiração",
                          description: "Uma respiração curta e presa é um sinal clássico de ansiedade. Uma respiração profunda indica calma e equilíbrio.",
                        },
                      ].map((point, idx) => (
                        <Card key={idx} className="border-l-4 border-l-indigo-500">
                          <CardHeader>
                            <CardTitle className="text-base">{point.title}</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-slate-600">{point.description}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full mt-6"
                  size="lg"
                  variant={completedSections["sinais"] ? "default" : "outline"}
                  onClick={() => toggleSection("sinais")}
                >
                  {completedSections["sinais"] ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Compreendido
                    </>
                  ) : (
                    "Marcar como completo"
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Exercises Section */}
        <section className="mt-12 mb-12">
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-t-lg">
              <div className="flex items-start gap-3">
                <BookOpen className="w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <CardTitle className="text-2xl">Exercícios Práticos</CardTitle>
                  <CardDescription className="text-cyan-100">
                    Sentindo a conexão corpo-mente
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-slate-700 mb-6">
                O conhecimento só se torna sabedoria quando é vivenciado. Os exercícios a seguir foram desenhados para provar de forma inequívoca como suas emoções e pensamentos têm um impacto físico real e imediato no seu corpo.
              </p>

              <div className="space-y-4">
                {[
                  {
                    id: "exercicio1",
                    title: "Exercício 1: O Peso das Emoções",
                    duration: "1 minuto",
                    steps: [
                      "Fique em pé e estenda os dois braços à sua frente.",
                      "Feche os olhos.",
                      "Imagine que em um dos braços você segura uma mochila muito pesada, cheia de pedras.",
                      "No outro braço, imagine que você segura um balão leve e colorido.",
                      "Permaneça nesta posição por 1 minuto, sentindo o peso e a leveza.",
                      "Abra os olhos e abaixe os braços lentamente.",
                    ],
                    message: "As emoções têm peso real no corpo. Responsabilidades e culpas pesam fisicamente sobre nós.",
                  },
                  {
                    id: "exercicio2",
                    title: "Exercício 2: O Espelho das Expressões",
                    duration: "1 minuto",
                    steps: [
                      "Fique em frente a um espelho.",
                      "Coloque no rosto uma expressão de raiva intensa. Franza a testa, endureça a mandíbula.",
                      "Mantenha essa expressão por 30 segundos e perceba o que acontece com o resto do seu corpo.",
                      "Agora, relaxe o rosto e sorria genuinamente.",
                      "Mantenha esse sorriso por 30 segundos e observe as mudanças em seu corpo.",
                    ],
                    message: "Emoções moldam não só o rosto, mas todo o corpo. Uma expressão facial ativa uma cadeia de reações físicas correspondentes.",
                  },
                ].map((exercise) => (
                  <Card key={exercise.id} className="border-2 border-slate-200">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{exercise.title}</CardTitle>
                          <Badge variant="secondary" className="mt-2">
                            ⏱️ {exercise.duration}
                          </Badge>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setExpandedExercise(expandedExercise === exercise.id ? null : exercise.id)}
                        >
                          {expandedExercise === exercise.id ? "−" : "+"}
                        </Button>
                      </div>
                    </CardHeader>
                    {expandedExercise === exercise.id && (
                      <CardContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-slate-900 mb-3">Instruções:</h4>
                          <ol className="space-y-2">
                            {exercise.steps.map((step, idx) => (
                              <li key={idx} className="flex gap-3 text-slate-700">
                                <span className="font-semibold text-cyan-600 flex-shrink-0">{idx + 1}.</span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        <div className="bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded">
                          <p className="text-sm text-cyan-900">
                            <span className="font-semibold">Mensagem Central:</span> {exercise.message}
                          </p>
                        </div>

                        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                          <p className="text-sm text-blue-900 font-semibold mb-2">Diário de Bordo:</p>
                          <textarea
                            placeholder="Anote aqui suas observações e sensações durante o exercício..."
                            className="w-full p-3 border border-blue-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            rows={3}
                          />
                        </div>

                        <Button
                          className="w-full"
                          onClick={() => toggleSection(exercise.id)}
                          variant={completedSections[exercise.id] ? "default" : "outline"}
                        >
                          {completedSections[exercise.id] ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 mr-2" />
                              Exercício Completo
                            </>
                          ) : (
                            "Marcar exercício como completo"
                          )}
                        </Button>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Conclusion Section */}
        <section className="mb-12">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
            <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-lg">
              <div className="flex items-start gap-3">
                <Award className="w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <CardTitle className="text-2xl">Seus Próximos Passos</CardTitle>
                  <CardDescription className="text-purple-100">
                    Conclusão e continuação da jornada
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4 mb-6">
                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700">
                    <span className="font-semibold">Qualquer pessoa pode aprender</span> a ser um Analista Corporal. Não é um dom, é uma habilidade que se desenvolve com método e prática.
                  </p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700">
                    <span className="font-semibold">O corpo é um mapa vivo</span> das emoções. Ele nunca mente sobre as histórias que carrega.
                  </p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700">
                    <span className="font-semibold">Você já começou a praticar</span> essa habilidade! Com os exercícios e os pontos de observação, seu olhar já está mais treinado do que antes.
                  </p>
                </div>
              </div>

              <div className="bg-purple-100 border-l-4 border-purple-600 p-4 rounded-lg">
                <p className="text-purple-900 italic font-semibold">
                  "O CORPO NUNCA MENTE. APRENDA A ESCUTAR." – Priscilla Moreira
                </p>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-slate-700 mb-3">
                  Seu próximo passo é levar a <span className="font-semibold">"Observação Atenta"</span> para o seu cotidiano. Observe as pessoas no trabalho, em casa, na rua. Faça isso com curiosidade e sem julgamento, apenas como um exercício de percepção.
                </p>
                <p className="text-slate-700">
                  Na próxima aula, aprofundaremos ainda mais, explorando como as doenças físicas muitas vezes nascem de emoções não resolvidas. Continue firme nesta jornada.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Call to Action */}
        {progressPercentage === 100 && (
          <div className="text-center py-8">
            <div className="inline-block bg-gradient-to-r from-amber-400 to-orange-500 text-white px-8 py-4 rounded-lg shadow-lg">
              <p className="text-lg font-bold mb-2">🎉 Parabéns!</p>
              <p className="text-sm">Você completou a Aula 1! Prepare-se para a próxima aula.</p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-slate-400">
            Terapeuta Analista Corporal © 2024 | Uma jornada de transformação e autoconhecimento
          </p>
        </div>
      </footer>
    </div>
  );
}
