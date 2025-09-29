"use client";

import React, { useState, useRef, useEffect } from "react";
import Head from "next/head";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles.css";

export default function Home() {
  const [jogoAtivo, setJogoAtivo] = useState(false);
  const [pontuacao, setPontuacao] = useState(0);
  const [alvo, setAlvo] = useState(null);
  const [tempoRestante, setTempoRestante] = useState(30);
  const painelRef = useRef(null);

  useEffect(() => {
    let timer;
    if (jogoAtivo && tempoRestante > 0) {
      timer = setInterval(() => {
        setTempoRestante((prev) => {
          if (prev <= 1) {
            setJogoAtivo(false);
            setAlvo(null);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [jogoAtivo, tempoRestante]);

  function iniciarJogo() {
    setPontuacao(0);
    setTempoRestante(30);
    setJogoAtivo(true);
    geraAlvo();
  }

  function pararJogo() {
    setJogoAtivo(false);
    setAlvo(null);
  }

  function geraAlvo() {
    const painel = painelRef.current;
    if (!painel) return;
    const w = painel.clientWidth - 40;
    const h = painel.clientHeight - 40;
    const x = Math.random() * w;
    const y = Math.random() * h;
    setAlvo({ x, y });
  }

  function acertarAlvo(e) {
    e.stopPropagation();
    setPontuacao((p) => p + 1);
    geraAlvo();
  }

  function cliquePainel() {
    if (!jogoAtivo) return;
    setPontuacao((p) => Math.max(0, p - 1));
  }

  return (
    <>
      <Head>
        <title>AimLab Jogo</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="container mt-5">
        <h1 className="text-center mb-4">AimLab Jogo</h1>
        <div className="d-flex justify-content-center gap-3 mb-3">
          <button
            className="btn btn-primary"
            onClick={iniciarJogo}
            disabled={jogoAtivo}
          >
            Iniciar
          </button>
          <button
            className="btn btn-danger"
            onClick={pararJogo}
            disabled={!jogoAtivo}
          >
            Parar
          </button>
        </div>
        <div className="text-center mb-3">
          <p className="fs-4">Pontuação: {pontuacao}</p>
          <p className="fs-5">Tempo Restante: {tempoRestante}s</p>
        </div>
        <div
          ref={painelRef}
          onClick={cliquePainel}
          className="position-relative bg-light rounded game-panel"
          style={{
            height: "400px",
            cursor: jogoAtivo ? "crosshair" : "default",
            userSelect: "none",
            overflow: "hidden",
          }}
        >
          {alvo && jogoAtivo && (
            <div
              onClick={acertarAlvo}
              className="bg-danger rounded-circle position-absolute target"
              style={{
                width: 40,
                height: 40,
                left: alvo.x,
                top: alvo.y,
                transition: "all 0.2s ease",
              }}
            />
          )}
        </div>
      </div>
    </>
  );
}