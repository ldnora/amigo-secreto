import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Amigo Secreto",
  description: "Creche da Heloísa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

/*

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

*/