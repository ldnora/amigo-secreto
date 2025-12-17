"use client";

import React, { useState, useEffect } from "react";
import { Gift, ChevronRight, Trophy, Users, CheckCircle } from "lucide-react";

type Stage = "intro" | "clues" | "voting";

interface Pessoa {
  id: number;
  nome: string;
  emoji: string;
}

interface Pista {
  titulo: string;
  conteudo: string;
  tipo: "texto" | "imagem" | "video" | "youtube";
  pontos: number;
  media?: string;
}

interface Votes {
  [key: number]: number;
}

export default function AmigoSecreto() {
  const [stage, setStage] = useState<Stage>("intro");
  const [currentClue, setCurrentClue] = useState<number>(0);
  const [votes, setVotes] = useState<Votes>({});
  const [hasVoted, setHasVoted] = useState<boolean>(false);
  const [revealed, setRevealed] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [votedPersonId, setVotedPersonId] = useState<number | null>(null);

  const pessoas: Pessoa[] = [
    { id: 1, nome: "Gregori", emoji: "👨‍💻" },
    { id: 2, nome: "Heloísa", emoji: "🗣️" },
    { id: 3, nome: "Isabel", emoji: "🎥" },
    { id: 4, nome: "Ventorini", emoji: "🧑‍⚖️" },
    { id: 5, nome: "João Pedro", emoji: "🐮" },
    { id: 6, nome: "Leandro", emoji: "👨‍💻" },
    { id: 7, nome: "Leonardo", emoji: "📂" },
    { id: 8, nome: "Paquebet", emoji: "⚽" },
    { id: 9, nome: "Piano", emoji: "🎹" },
    { id: 10, nome: "Maria Isabel", emoji: "💊" },
    { id: 11, nome: "Maria Luiza", emoji: "💇‍♀️" },
    { id: 12, nome: "Mariana", emoji: "🎹" },
    { id: 13, nome: "Miguel", emoji: "🦷" },
    { id: 14, nome: "Holand", emoji: "🐶" },
  ];

  const respostaCorreta: number = 10;

  const pistas: Pista[] = [
    {
      titulo: "Pista 1:",
      conteudo: "É para ser difícil hehe",
      tipo: "youtube",
      media:
        "https://www.youtube.com/embed/u2drpoVGNfI?playsinline=1&autoplay=1&loop=1&playlist=u2drpoVGNfI",
      pontos: 100,
    },
    {
      titulo: "Pista 2:",
      conteudo: "Jardim de Maria",
      tipo: "imagem",
      media: "jardim_de_maria.png",
      pontos: 75,
    },
    {
      titulo: "Pista 3: 🇻🇦",
      conteudo: "É uma pessoa católica",
      tipo: "texto",
      pontos: 50,
    },
    {
      titulo: "Pista 4:",
      conteudo: "Quem é atendo, sabe o que é",
      tipo: "imagem",
      media: "/secret.png",
      pontos: 25,
    },
    {
      titulo: "Pista 5:",
      conteudo: "É uma pessoa gente boa",
      tipo: "imagem",
      media: "/gente-boa.jpg",
      pontos: 25,
    },
    {
      titulo: "Pista 6:",
      conteudo: "Essa imagem representa essa pessoa",
      tipo: "imagem",
      media: "/lirio.jpg",
      pontos: 25,
    },
    {
      titulo: "Pista 7:",
      conteudo: "Essa imagem também representa essa pessoa (alegria)",
      tipo: "imagem",
      media: "/girassol.webp",
      pontos: 25,
    },
  ];

  useEffect(() => {
    const stored = localStorage.getItem("amigoSecretoVotes");
    if (stored) {
      try {
        setVotes(JSON.parse(stored));
      } catch (e) {
        console.error("Erro ao carregar votos:", e);
      }
    }
  }, []);

  const avancarPista = (): void => {
    if (currentClue < pistas.length - 1) {
      setCurrentClue(currentClue + 1);
      setScore(score + pistas[currentClue].pontos);
    } else {
      setStage("voting");
    }
  };

  const votar = (pessoaId: number): void => {
    const newVotes: Votes = { ...votes };
    newVotes[pessoaId] = (newVotes[pessoaId] || 0) + 1;
    setVotes(newVotes);
    localStorage.setItem("amigoSecretoVotes", JSON.stringify(newVotes));
    setHasVoted(true);
    setVotedPersonId(pessoaId);

    setTimeout(() => {
      setRevealed(true);
    }, 1000);
  };

  const totalVotos: number = Object.values(votes).reduce((a, b) => a + b, 0);

  const getPorcentagem = (pessoaId: number): string => {
    if (totalVotos === 0) return "0.0";
    return (((votes[pessoaId] || 0) / totalVotos) * 100).toFixed(1);
  };

  if (stage === "intro") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center transform hover:scale-105 transition-transform">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <Gift className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Quem é o amigue secrete do Leandro? 🎁
          </h1>
          <p className="text-gray-600 mb-8">
            Receba as pistas e vote em quem você acha que é. Não seja bagre ao votar na pessoa errada!
          </p>
          <button
            onClick={() => setStage("clues")}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2 mx-auto"
          >
            Bora lá
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  if (stage === "clues") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-4 flex items-center justify-center">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-3xl shadow-2xl p-6 mb-4">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <Trophy className="w-6 h-6 text-yellow-500" />
                <span className="font-bold text-lg">{score} pts</span>
              </div>
              <div className="text-sm text-gray-600">
                Pista {currentClue + 1} de {pistas.length}
              </div>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
              <div
                className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${((currentClue + 1) / pistas.length) * 100}%`,
                }}
              />
            </div>

            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 mb-6 min-h-[200px] flex flex-col justify-center">
              <h2 className="text-2xl font-bold text-purple-900 mb-4">
                {pistas[currentClue].titulo}
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                {pistas[currentClue].conteudo}
              </p>

              {pistas[currentClue].media &&
                pistas[currentClue].tipo === "imagem" && (
                  <div className="mt-4 rounded-xl overflow-hidden">
                    <img
                      src={pistas[currentClue].media}
                      alt="Pista visual"
                      className="w-full h-auto"
                    />
                  </div>
                )}

              {pistas[currentClue].media &&
                pistas[currentClue].tipo === "video" && (
                  <div className="mt-4 rounded-xl overflow-hidden">
                    <video
                      src={pistas[currentClue].media}
                      controls
                      className="w-full h-auto"
                    />
                  </div>
                )}

              {pistas[currentClue].media &&
                pistas[currentClue].tipo === "youtube" && (
                  <div className="mt-4 rounded-xl overflow-hidden aspect-video">
                    <iframe
                      src={pistas[currentClue].media}
                      title="YouTube video"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                )}
            </div>

            <button
              onClick={avancarPista}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              {currentClue < pistas.length - 1
                ? "Próxima Pista"
                : "Ir para Votação"}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="text-center text-white text-sm">
            💡 Quanto mais cedo acertar, mais pontos você ganha!
          </div>
        </div>
      </div>
    );
  }

  if (stage === "voting") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-4 py-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-6 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-8 h-8 text-purple-600" />
              <h2 className="text-2xl font-bold text-gray-800">
                {hasVoted ? "Resultado da Votação" : "Quem você acha que é?"}
              </h2>
            </div>

            {!hasVoted && (
              <p className="text-gray-600 mb-6">
                Baseado nas pistas, vote em quem você acha que eu tirei!
              </p>
            )}

            <div className="space-y-3">
              {pessoas.map((pessoa) => {
                const porcentagem = getPorcentagem(pessoa.id);
                const isCorrect = pessoa.id === respostaCorreta;

                return (
                  <div key={pessoa.id}>
                    {!hasVoted ? (
                      <button
                        onClick={() => votar(pessoa.id)}
                        className="w-full bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 border-2 border-purple-200 rounded-2xl p-4 flex items-center gap-4 transition-all transform hover:scale-105"
                      >
                        <span className="text-4xl">{pessoa.emoji}</span>
                        <span className="text-lg font-semibold text-gray-800">
                          {pessoa.nome}
                        </span>
                      </button>
                    ) : (
                      <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-2xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className="text-3xl">{pessoa.emoji}</span>
                            <span className="text-lg font-semibold text-gray-800">
                              {pessoa.nome}
                            </span>
                            {revealed && isCorrect && (
                              <CheckCircle className="w-6 h-6 text-green-500" />
                            )}
                          </div>
                          <span className="text-lg font-bold text-purple-600">
                            {porcentagem}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className={`h-3 rounded-full transition-all duration-1000 ${
                              revealed && isCorrect
                                ? "bg-gradient-to-r from-green-400 to-green-600"
                                : "bg-gradient-to-r from-purple-400 to-pink-400"
                            }`}
                            style={{ width: `${porcentagem}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {revealed && (
              <div
                className={`mt-8 border-2 rounded-2xl p-6 text-center ${
                  votedPersonId === respostaCorreta
                    ? "bg-gradient-to-r from-green-50 to-emerald-50 border-green-200"
                    : "bg-gradient-to-r from-red-50 to-orange-50 border-red-200"
                }`}
              >
                {votedPersonId === respostaCorreta ? (
                  <>
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      🎉 Parabéns! Você acertou!
                    </h3>
                    <p className="text-gray-600 mb-2">
                      Minha amigue secrete é a {" "}
                      {pessoas.find((p) => p.id === respostaCorreta)?.nome}!
                    </p>
                    <p className="text-gray-600 mb-4">
                      {votes[respostaCorreta] > 1
                        ? `Você e mais ${
                            votes[respostaCorreta] - 1
                          } pessoa(s) acertaram!`
                        : "Você foi o(a) único(a) a acertar!"}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-4xl">😅</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      Mas tu é um BAGRE mesmo
                    </h3>
                    <p className="text-red-600 font-semibold mb-2">
                      Você errou! Não foi{" "}
                      {pessoas.find((p) => p.id === votedPersonId)?.nome}
                    </p>
                    <p className="text-gray-600 mb-2">
                      Meu amigue secrete é a{" "}
                      <strong>
                        {pessoas.find((p) => p.id === respostaCorreta)?.nome}
                      </strong>
                    </p>
                    <p className="text-gray-500 text-sm">
                      Não tem segunda chance para bagre e não fale quem eu tirei para as outras pessoas
                    </p>
                  </>
                )}
                <div className="mt-4 pt-4 border-t border-gray-300">
                  <div className="text-sm text-gray-500">
                    Total de votos: {totalVotos}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
