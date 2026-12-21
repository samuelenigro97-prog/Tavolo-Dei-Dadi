// Icone tematiche per Tavolo dei Dadi: Formula Ibrida Perfetta
// - Game-Icons.net (SVG vettoriali puri) per Armi, Attacchi, Incantesimi, Difese e Oggetti.
// - Glifi Runici (Neon Arcani con bagliore esoterico) per Poteri del Patrono, Debito e Araldi del Segreto.

import React from 'react';
import { datiIncantesimo } from '../data/incantesimi.js';
import { iconaPerIncantesimo } from '../data/iconeIncantesimi.js';
import { ePozioneOConsumabile } from '../rules/regole.js';

// --- GAME-ICONS.NET SVG DEFINITIONS (viewBox 0 0 24 24) ---
const SVG_GAME_ICONS = {
  // Spade e Lame pesanti (Spada lunga, Spadone, Spada a due mani)
  spadone: (
    <path d="M6.92 5L5 6.92L8.08 10L3 15.08V19H6.92L12 13.92L15.08 17L17 15.08L6.92 5M19 3L15.08 6.92L16.5 8.34L18.42 6.42L20.58 8.58L18.66 10.5L20.08 11.92L24 8L19 3M14.5 11.08L12.92 9.5L10.5 11.92L12.08 13.5L14.5 11.08Z" />
  ),
  // Spade fini e armi accurate (Stocco, Scimitarra, Spada corta)
  stocco: (
    <path d="M21.5 2.5L19 5L20 6L18 8L16.5 6.5L6.5 16.5L8 18L6 20L7 21L4.5 23.5L0.5 19.5L3 17L4 18L6 16L4.5 14.5L14.5 4.5L16 6L18 4L19 5L21.5 2.5Z" />
  ),
  // Pugnali e Lame corte (Daga, Pugnale)
  pugnale: (
    <path d="M4 2L2 4L8 10L6 12L8 14L10 12L12 14L14 12L12 10L14 8L12 6L10 8L4 2Z" />
  ),
  // Asce da guerra e bipenni (Ascia, Bipenne, Accetta)
  ascia: (
    <path d="M12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2M12 4C16.4 4 20 7.6 20 12C20 16.4 16.4 20 12 20C7.6 20 4 16.4 4 12C4 7.6 7.6 4 12 4M11 6V11H6V13H11V18H13V13H18V11H13V6H11Z" />
  ),
  // Martelli e Mazze (Maglio, Mazza, Martello da guerra)
  martello: (
    <>
      <polygon points="7,3 17,3 19,8 5,8" />
      <rect x="10.5" y="8" width="3" height="13" rx="1" />
    </>
  ),
  // Lance e Armi ad asta (Lancia, Picca, Alabarda, Falcione, Tridente)
  lancia: (
    <path d="M21 3L18 4L16 2L15 3L17 5L12 10L11 9L8 12L9 13L2 20L4 22L11 15L12 16L15 13L14 12L19 7L21 9L22 8L20 6L21 3Z" />
  ),
  // Archi (Arco lungo, Arco corto)
  arco: (
    <path d="M2 2V6C4.21 6 6 7.79 6 10C6 12.21 4.21 14 2 14V18C10.84 18 18 10.84 18 2H14C14 4.21 12.21 6 10 6C7.79 6 6 4.21 6 2H2M18 18L22 22M22 18L18 22" />
  ),
  // Balestre (Balestra pesante, Balestra leggera, Balestra a mano)
  balestra: (
    <path d="M12 2L1 21H23L12 2M12 6L19.5 19H4.5L12 6M11 10V14H13V10H11M11 16V18H13V16H11Z" />
  ),
  // Bastoni e Randelli (Randello, Bastone ferrato)
  bastone: (
    <path d="M19.07 4.93C17.12 2.98 13.96 2.98 12.01 4.93L3.53 13.41C2.55 14.39 2 15.7 2 17.09C2 18.48 2.55 19.79 3.53 20.77C4.51 21.75 5.82 22.3 7.21 22.3C8.6 22.3 9.91 21.75 10.89 20.77L19.37 12.29C21.32 10.34 21.32 7.18 19.37 5.23L19.07 4.93ZM5.65 19.35C5.26 18.96 5 18.44 5 17.89C5 17.34 5.26 16.82 5.65 16.43L13.42 8.66L15.54 10.78L7.77 18.55C7.38 18.94 6.86 19.2 6.31 19.2C6.07 19.2 5.85 19.14 5.65 19.05V19.35Z" />
  ),
  // Attacco generico / Spade incrociate (Mischia standard)
  spadeIncrociate: (
    <path d="M20.71 5.63L18.37 3.29C18 2.9 17.35 2.9 16.96 3.29L13.84 6.41L11.72 4.29C11.33 3.9 10.68 3.9 10.29 4.29L8.17 6.41L4.63 2.87L2.5 5L6.04 8.54L3.92 10.66C3.53 11.05 3.53 11.7 3.92 12.09L6.04 14.21L2.92 17.33C2.53 17.72 2.53 18.37 2.92 18.76L5.26 21.1C5.65 21.49 6.3 21.49 6.69 21.1L9.81 17.98L11.93 20.1C12.32 20.49 12.97 20.49 13.36 20.1L15.48 17.98L19.02 21.52L21.14 19.4L17.6 15.86L19.72 13.74C20.11 13.35 20.11 12.7 19.72 12.31L17.6 10.19L20.72 7.07C21.1 6.67 21.1 6.02 20.71 5.63Z" />
  ),
  // Fuoco (Palla di fuoco, Dardo di fuoco, Mani brucianti)
  fuoco: (
    <path d="M12 2C11.5 5 9 7 9 10C9 12 11 13 11 15C11 17 9.5 18 8 18C11 22 17 21 17 15C17 11 14 8 14 5C14 3.5 13 2.5 12 2Z" />
  ),
  // --- TRUCCHETTI ELEMENTALI & DI UTILITÀ (Magie minori / a volontà) ---
  trucchettoFuoco: (
    <path d="M12 2C11 5 8.5 7.5 8.5 11C8.5 13.8 10.5 16 12 16C11 14.5 10.8 13.5 11.2 12.5C11.8 12.5 12.5 12 13 11.2C13.5 13.5 15.5 14.5 15.5 17C15.5 19.5 13.8 21.5 12 21.5C9 21.5 6.5 19 6.5 15.5C6.5 11.5 9.8 8 12 2Z" />
  ),
  trucchettoGelo: (
    <path d="M12 2L15.5 10L14 22L12 18.5L10 22L8.5 10L12 2M12 5.8L10 10.5L11.2 18L12 16.2L12.8 18L14 10.5L12 5.8Z" />
  ),
  trucchettoFulmine: (
    <polygon points="13,2 4,13 11,13 9,22 20,10 13,10" />
  ),
  trucchettoTuono: (
    <>
      <polygon points="10,6 6,9 3,9 3,15 6,15 10,18" />
      <path d="M14 9C15.5 10.5 15.5 13.5 14 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  trucchettoRadioso: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2V6M12 18V22M2 12H6M18 12H22M4.93 4.93L7.76 7.76M16.24 16.24L19.07 19.07M4.93 19.07L7.76 16.24M16.24 7.76L19.07 4.93" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  trucchettoNecrotico: (
    <path d="M12 3C8.5 3 5.5 5.8 5.5 9.5C5.5 12 7 14 8.5 15.2V18H15.5V15.2C17 14 18.5 12 18.5 9.5C18.5 5.8 15.5 3 12 3ZM9.5 9C10.3 9 11 9.7 11 10.5C11 11.3 10.3 12 9.5 12C8.7 12 8 11.3 8 10.5C8 9.7 8.7 9 9.5 9ZM14.5 12C13.7 12 13 11.3 13 10.5C13 9.7 13.7 9 14.5 9C15.3 9 16 9.7 16 10.5C16 11.3 15.3 12 14.5 12ZM10.5 16.5H13.5V17.5H10.5V16.5Z" />
  ),
  trucchettoVeleno: (
    <path d="M12 2.5C12 2.5 6 10 6 15C6 18.31 8.69 21 12 21C15.31 21 18 18.31 18 15C18 10 12 2.5 12 2.5ZM10 16C9.45 16 9 15.55 9 15C9 13.5 10 12 11 11.5C11.3 12 11 13 11 14C11 15.1 10.55 16 10 16Z" />
  ),
  trucchettoForza: (
    <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
  ),
  trucchettoPsichico: (
    <>
      <path d="M12 5C7 5 2.73 8.11 1 12.5C2.73 16.89 7 20 12 20C17 20 21.27 16.89 23 12.5C21.27 8.11 17 5 12 5ZM12 17.5C9.24 17.5 7 15.26 7 12.5C7 9.74 9.24 7.5 12 7.5C14.76 7.5 17 9.74 17 12.5C17 15.26 14.76 17.5 12 17.5Z" />
      <circle cx="12" cy="12.5" r="2.5" />
    </>
  ),
  trucchettoArcano: (
    <path d="M12 2L13.8 9.5L21.5 11.5L13.8 13.5L12 21L10.2 13.5L2.5 11.5L10.2 9.5L12 2Z" />
  ),

  // --- INCANTESIMI DI LIVELLO (1°-9° Livello / Magie complesse da slot) ---
  incantesimoFuoco: (
    <path d="M12 2C9.5 4.5 7.5 8 8 11.5C6.2 11 5 12.5 5 14.5C5 18 8 21.5 12 21.5C17 21.5 20.5 17.5 20.5 13C20.5 8 16 5.5 16 5.5C16 5.5 16.5 8 14.5 9.5C13 8.2 12.8 5 12 2M12 14.5C11.2 14.5 10.5 15.2 10.5 16C10.5 17.1 11.4 18 12.5 18C13.6 18 14.5 17.1 14.5 16C14.5 14.8 13.5 14.5 12 14.5Z" />
  ),
  incantesimoGelo: (
    <>
      <path d="M12 1V23M1 12H23M4.22 4.22L19.78 19.78M4.22 19.78L19.78 4.22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <polygon points="12,5 13.5,7.5 10.5,7.5" />
      <polygon points="12,19 13.5,16.5 10.5,16.5" />
      <polygon points="5,12 7.5,10.5 7.5,13.5" />
      <polygon points="19,12 16.5,10.5 16.5,13.5" />
    </>
  ),
  incantesimoFulmine: (
    <>
      <polygon points="13,1 4,13 10,13 8,23 19,9 13,9" />
      <polygon points="17,5 13,12 16,12 14,19 21,9 17,9" opacity="0.65" />
    </>
  ),
  incantesimoTuono: (
    <>
      <polygon points="10,4 5,8 2,8 2,16 5,16 10,20" />
      <path d="M14 8C16 10 16 14 14 16M18 5C21 8 21 16 18 19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  incantesimoRadioso: (
    <>
      <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <path d="M12 1V4M12 20V23M1 12H4M20 12H23M4.2 4.2L6.8 6.8M17.2 17.2L19.8 19.8M4.2 19.8L6.8 17.2M17.2 6.8L19.8 4.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
    </>
  ),
  incantesimoNecrotico: (
    <>
      <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 2" />
      <path d="M12 4C8.68 4 6 6.68 6 10C6 12.38 7.38 14.44 9.38 15.42V18H14.62V15.42C16.62 14.44 18 12.38 18 10C18 6.68 15.32 4 12 4ZM9.5 9.5C10.33 9.5 11 10.17 11 11C11 11.83 10.33 12.5 9.5 12.5C8.67 12.5 8 11.83 8 11C8 10.17 8.67 9.5 9.5 9.5ZM14.5 12.5C13.67 12.5 13 11.83 13 11C13 10.17 13.67 9.5 14.5 9.5C15.33 9.5 16 10.17 16 11C16 11.83 15.33 12.5 14.5 12.5Z" />
    </>
  ),
  incantesimoVeleno: (
    <path d="M13 2H11V5H7V8L9 10V20C9 21.1 9.9 22 11 22H13C14.1 22 15 21.1 15 20V10L17 8V5H13V2M11 7H13V8L11.5 9.5L13 11V20H11V11L12.5 9.5L11 8V7M12 13C12.83 13 13.5 13.67 13.5 14.5C13.5 15.33 12.83 16 12 16C11.17 16 10.5 15.33 10.5 14.5C10.5 13.67 11.17 13 12 13Z" />
  ),
  incantesimoForza: (
    <>
      <polygon points="12,2 14.5,8.5 21,10 16,14.5 17.5,21 12,17.5 6.5,21 8,14.5 3,10 9.5,8.5" />
      <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  incantesimoPsichico: (
    <path d="M12 3C7.5 3 4 6.5 4 11C4 13.2 4.9 15.1 6.3 16.5L6 21H11V19C11.3 19 11.7 19 12 19C16.5 19 20 15.5 20 11C20 6.5 16.5 3 12 3M8 11C8 8.8 9.8 7 12 7C14.2 7 16 8.8 16 11C16 13.2 14.2 15 12 15C10.5 15 9.2 14.1 8.5 13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  ),
  incantesimoArcano: (
    <path d="M4 3H18C19.1 3 20 3.9 20 5V19C20 20.1 19.1 21 18 21H4C2.9 21 2 20.1 2 19V5C2 3.9 2.9 3 4 3ZM6 7H16V9H6V7ZM6 11H14V13H6V11ZM6 15H12V17H6V15Z" />
  ),
  // Dardo Incantato / Magia infallibile / Dardi
  dardoMagico: (
    <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
  ),
  // Gelo / Freddo (Raggio di gelo, Cono di freddo)
  gelo: (
    <path d="M12 2V22M2 12H22M5 5L19 19M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  ),
  // Fulmine / Tuono (Saetta, Fulmine, Onda tonante)
  fulmine: (
    <polygon points="13,2 3,14 12,14 11,22 21,10 12,10" />
  ),
  // Guarigione / Sacro (Cura ferite, Parola guaritrice)
  cura: (
    <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" />
  ),
  // Radioso / Luce (Luce sacra, Fiamma sacra)
  radioso: (
    <>
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1V4M12 20V23M1 12H4M20 12H23M4.22 4.22L6.34 6.34M17.66 17.66L19.78 19.78M4.22 19.78L6.34 17.66M17.66 6.34L19.78 4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  // Necrotico / Morte / Tocco gelido
  necrotico: (
    <path d="M12 2C7.58 2 4 5.58 4 10C4 13.15 5.82 15.88 8.5 17.2V20H15.5V17.2C18.18 15.88 20 13.15 20 10C20 5.58 16.42 2 12 2ZM9 9C9.83 9 10.5 9.67 10.5 10.5C10.5 11.33 9.83 12 9 12C8.17 12 7.5 11.33 7.5 10.5C7.5 9.67 8.17 9 9 9ZM15 12C14.17 12 13.5 11.33 13.5 10.5C13.5 9.67 14.17 9 15 9C15.83 9 16.5 9.67 16.5 10.5C16.5 11.33 15.83 12 15 12Z" />
  ),
  // Veleno / Acido / Spruzzo velenoso
  veleno: (
    <path d="M12 2.69L6 13.5C6 16.81 8.69 19.5 12 19.5C15.31 19.5 18 16.81 18 13.5L12 2.69Z" />
  ),
  // Incantesimo Arcano generico / Stella arcana / Trucchetto
  arcano: (
    <path d="M12 2L14.4 7.6L20.5 8.2L15.8 12.3L17.2 18.2L12 15.1L6.8 18.2L8.2 12.3L3.5 8.2L9.6 7.6L12 2Z" />
  ),
  // Libro / Grimorio / Rituale
  libro: (
    <path d="M4 3H18C19.1 3 20 3.9 20 5V19C20 20.1 19.1 21 18 21H4C2.9 21 2 20.1 2 19V5C2 3.9 2.9 3 4 3ZM6 7H16V9H6V7ZM6 11H14V13H6V11ZM6 15H12V17H6V15Z" />
  ),
  // Difesa / Scudo / Parata / Reazione
  scudo: (
    <path d="M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1ZM12 11.99H19C18.47 16.11 15.72 19.78 12 20.93V12H5V6.3L12 3.19V11.99Z" />
  ),
  // Oggetto / Pozione
  pozione: (
    <path d="M13 2H11V5H6V8L8 10V20C8 21.1 8.9 22 10 22H14C15.1 22 16 21.1 16 20V10L18 8V5H13V2M10 7H14V8L12.5 9.5L14 11V20H10V11L11.5 9.5L10 8V7Z" />
  ),
  // Pergamena / Papiro
  pergamena: (
    <path d="M19 3H7C4.79 3 3 4.79 3 7C3 8.35 3.67 9.54 4.71 10.28C4.26 11.11 4 12.03 4 13C4 16.31 6.69 19 10 19H17C19.21 19 21 17.21 21 15V5C21 3.89 20.11 3 19 3ZM6 7C6 6.45 6.45 6 7 6H18V8H7C6.45 8 6 7.55 6 7ZM10 17C7.79 17 6 15.21 6 13C6 11.9 6.45 10.9 7.18 10.18C7.44 10.24 7.72 10.28 8 10.28H18V15C18 16.1 17.1 17 16 17H10Z" />
  ),
  // Dado d20 / Tiro dei dadi
  dado: (
    <>
      <polygon points="12,2 21,7.5 21,16.5 12,22 3,16.5 3,7.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <polyline points="3,7.5 12,12 21,7.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <line x1="12" y1="12" x2="12" y2="22" stroke="currentColor" strokeWidth="1.8" />
      <polyline points="12,2 7,10 12,12 17,10 12,2" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </>
  ),
  // Teschio / Bersaglio sconfitto
  teschio: (
    <path d="M12 2C7.58 2 4 5.58 4 10C4 13.15 5.82 15.88 8.5 17.2V20H15.5V17.2C18.18 15.88 20 13.15 20 10C20 5.58 16.42 2 12 2ZM9 9C9.83 9 10.5 9.67 10.5 10.5C10.5 11.33 9.83 12 9 12C8.17 12 7.5 11.33 7.5 10.5C7.5 9.67 8.17 9 9 9ZM15 12C14.17 12 13.5 11.33 13.5 10.5C13.5 9.67 14.17 9 15 9C15.83 9 16.5 9.67 16.5 10.5C16.5 11.33 15.83 12 15 12Z" />
  ),
  // Cuore / Punti Ferita / Vita
  cuore: (
    <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" />
  ),
  // Zaino / Inventario
  zaino: (
    <path d="M18 6H16V4C16 2.9 15.1 2 14 2H10C8.9 2 8 2.9 8 4V6H6C4.9 6 4 6.9 4 8V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8C20 6.9 19.1 6 18 6ZM10 4H14V6H10V4ZM18 20H6V14H18V20ZM18 12H6V8H8V10H16V8H18V12Z" />
  ),
  // Lente / Cerca / Compendio
  lente: (
    <path d="M15.5 14H14.71L14.43 13.73C15.41 12.59 16 11.11 16 9.5C16 5.91 13.09 3 9.5 3C5.91 3 3 5.91 3 9.5C3 13.09 5.91 16 9.5 16C11.11 16 12.59 15.41 13.73 14.43L14 14.71V15.5L19 20.49L20.49 19L15.5 14ZM9.5 14C7.01 14 5 11.99 5 9.5C5 7.01 7.01 5 9.5 5C11.99 5 14 7.01 14 9.5C14 11.99 11.99 14 9.5 14Z" />
  ),
  // Nuvola / Cloud Sync
  nuvola: (
    <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4C9.11 4 6.6 5.64 5.35 8.04C2.34 8.36 0 10.91 0 14C0 17.31 2.69 20 6 20H19C21.76 20 24 17.76 24 15C24 12.36 21.95 10.22 19.35 10.04ZM19 18H6C3.79 18 2 16.21 2 14C2 11.95 3.53 10.24 5.56 10.03L6.63 9.92L7.13 8.97C8.08 7.14 9.94 6 12 6C14.62 6 16.88 7.86 17.39 10.43L17.69 11.93L19.22 12.04C20.78 12.14 22 13.45 22 15C22 16.65 20.65 18 19 18Z" />
  ),
  // Mappa del mondo / Viaggio
  mappa: (
    <path d="M20.5 3L14 5.5L9.5 3.5L3.5 6V21L10 18.5L14.5 20.5L20.5 18V3ZM15 18.5L10 16.5V5.5L15 7.5V18.5Z" />
  ),
  // Campana / Notifiche
  campana: (
    <path d="M12 22C13.1 22 14 21.1 14 20H10C10 21.1 10.9 22 12 22ZM18 16V11C18 7.93 16.37 5.36 13.5 4.68V4C13.5 3.17 12.83 2.5 12 2.5C11.17 2.5 10.5 3.17 10.5 4V4.68C7.64 5.36 6 7.92 6 11V16L4 18V19H20V18L18 16ZM16 17H8V11C8 8.52 9.51 6.5 12 6.5C14.49 6.5 16 8.52 16 11V17Z" />
  ),
  // Cestino / Elimina
  cestino: (
    <path d="M6 19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19V7H6V19ZM19 4H15.5L14.5 3H9.5L8.5 4H5V6H19V4Z" />
  ),
  // Level Up / Avanzamento di livello
  levelUp: (
    <path d="M12 3L4 9H9V17H15V9H20L12 3ZM4 19H20V21H4V19Z" />
  ),
  // Sole / Tema Chiaro
  sole: (
    <path d="M12 7C9.24 7 7 9.24 7 12C7 14.76 9.24 17 12 17C14.76 17 17 14.76 17 12C17 9.24 14.76 7 12 7ZM12 2C12.55 2 13 2.45 13 3V5C13 5.55 12.55 6 12 6C11.45 6 11 5.55 11 5V3C11 2.45 11.45 2 12 2ZM12 18C12.55 18 13 18.45 13 19V21C13 21.55 12.55 22 12 22C11.45 22 11 21.55 11 21V19C11 18.45 11.45 18 12 18ZM22 12C22 12.55 21.55 13 21 13H19C18.45 13 18 12.55 18 12C18 11.45 18.45 11 19 11H21C21.55 11 22 11.45 22 12ZM6 12C6 12.55 5.55 13 5 13H3C2.45 13 2 12.55 2 12C2 11.45 2.45 11 3 11H5C5.55 11 6 11.45 6 12Z" />
  ),
  // Luna / Tema Scuro
  luna: (
    <path d="M12.3 2C12.2 2 12.1 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22C17.5 22 22 17.5 22 12C22 11.9 22 11.8 22 11.7C21.2 12.2 20.1 12.5 19 12.5C14.9 12.5 11.5 9.1 11.5 5C11.5 3.9 11.8 2.8 12.3 2Z" />
  ),
  // Eclissi / Tema Auto
  eclissi: (
    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20V4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" />
  ),
  // Bestia / Zampa / Forma Selvatica
  bestia: (
    <path d="M4.5 9.5C5.3 9.5 6 8.8 6 8C6 7.2 5.3 6.5 4.5 6.5C3.7 6.5 3 7.2 3 8C3 8.8 3.7 9.5 4.5 9.5ZM8.5 6.5C9.3 6.5 10 5.8 10 5C10 4.2 9.3 3.5 8.5 3.5C7.7 3.5 7 4.2 7 5C7 5.8 7.7 6.5 8.5 6.5ZM15.5 6.5C16.3 6.5 17 5.8 17 5C17 4.2 16.3 3.5 15.5 3.5C14.7 3.5 14 4.2 14 5C14 5.8 14.7 6.5 15.5 6.5ZM19.5 9.5C20.3 9.5 21 8.8 21 8C21 7.2 20.3 6.5 19.5 6.5C18.7 6.5 18 7.2 18 8C18 8.8 18.7 9.5 19.5 9.5ZM17.3 12.3C16.5 11.5 15.4 11 12 11C8.6 11 7.5 11.5 6.7 12.3C5.6 13.4 5.2 15 6 16.5C7 18.5 9.5 20.5 12 20.5C14.5 20.5 17 18.5 18 16.5C18.8 15 18.4 13.4 17.3 12.3Z" />
  ),
  // Mago / Incantatore
  mago: (
    <path d="M12 2L9 8H15L12 2ZM3 19C4.5 17 8 16 12 16C16 16 19.5 17 21 19V21H3V19ZM12 9C10.5 9 8.5 9.5 8.5 11V14H15.5V11C15.5 9.5 13.5 9 12 9Z" />
  ),
  // Attrezzi
  attrezzi: (
    <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.5 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z" />
  ),
  // Stella
  stella: (
    <path d="M12 2L14.4 7.6L20.5 8.2L15.8 12.3L17.2 18.2L12 15.1L6.8 18.2L8.2 12.3L3.5 8.2L9.6 7.6L12 2Z" />
  ),

  // --- ICONE TEMATICHE INCANTESIMI (effetto / tema reale, nitide a 16px) ---

  // Guarigione (famiglia Cuore: tutte inconfondibilmente cuori, ma distinte tra loro)
  curaParola: (
    <>
      <path d="M9.5 19.5L8.4 18.5C4.5 15 2 12.7 2 9.8C2 7.4 3.9 5.5 6.2 5.5C7.6 5.5 8.8 6.1 9.5 7.1C10.2 6.1 11.4 5.5 12.8 5.5C15.1 5.5 17 7.4 17 9.8C17 12.7 14.5 15 10.6 18.5L9.5 19.5Z" />
      <path d="M18.2 7.8C19.6 9.1 19.6 11.7 18.2 13" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M20.6 5.6C22.8 8 22.8 12.8 20.6 15.2" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </>
  ),
  curaMassa: (
    <>
      <path d="M12 21L10.8 19.9C6.8 16.3 4.5 14.2 4.5 11.5C4.5 9.3 6.2 7.6 8.3 7.6C9.6 7.6 10.8 8.2 12 9.4C13.2 8.2 14.4 7.6 15.7 7.6C17.8 7.6 19.5 9.3 19.5 11.5C19.5 14.2 17.2 16.3 13.2 19.9L12 21Z" />
      <path d="M5.5 6.8L4.9 6.2C3.1 4.6 2 3.6 2 2.5C2 1.6 2.7 1 3.6 1C4.3 1 4.9 1.4 5.5 2C6.1 1.4 6.7 1 7.4 1C8.3 1 9 1.6 9 2.5C9 3.6 7.9 4.6 6.1 6.2L5.5 6.8Z" opacity="0.82" />
      <path d="M18.5 6.8L17.9 6.2C16.1 4.6 15 3.6 15 2.5C15 1.6 15.7 1 16.6 1C17.3 1 17.9 1.4 18.5 2C19.1 1.4 19.7 1 20.4 1C21.3 1 22 1.6 22 2.5C22 3.6 20.9 4.6 19.1 6.2L18.5 6.8Z" opacity="0.82" />
    </>
  ),
  curaPreghiera: (
    <>
      <path d="M12 21.5L10.9 20.5C7 17 4.5 14.8 4.5 12C4.5 9.8 6.2 8 8.4 8C9.7 8 11 8.6 12 9.7C13 8.6 14.3 8 15.6 8C17.8 8 19.5 9.8 19.5 12C19.5 14.8 17 17 13.1 20.5L12 21.5Z" />
      <path d="M12 2V5M6.5 3.5L8 5.5M17.5 3.5L16 5.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </>
  ),
  curaSuprema: (
    <>
      <path d="M12 21.5L10.55 20.15C5.4 15.5 2 12.4 2 8.6C2 5.5 4.4 3.1 7.5 3.1C9.24 3.1 10.9 3.9 12 5.2C13.1 3.9 14.76 3.1 16.5 3.1C19.6 3.1 22 5.5 22 8.6C22 12.4 18.6 15.5 13.45 20.15L12 21.5Z" fill="none" stroke="currentColor" strokeWidth="2.1" />
      <path d="M12 7.5V15.5M8 11.5H16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  curaRigenera: (
    <>
      <path d="M12 17.5L11.1 16.7C8.2 14.1 6.5 12.5 6.5 10.4C6.5 8.8 7.7 7.5 9.3 7.5C10.3 7.5 11.3 8 12 8.9C12.7 8 13.7 7.5 14.7 7.5C16.3 7.5 17.5 8.8 17.5 10.4C17.5 12.5 15.8 14.1 12.9 16.7L12 17.5Z" />
      <path d="M4.5 7.5A9 9 0 0 1 19 5.5M19.5 16.5A9 9 0 0 1 5 18.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <polygon points="19.8,2.8 20.5,7 16.5,6.2" />
      <polygon points="4.2,21.2 3.5,17 7.5,17.8" />
    </>
  ),
  curaAura: (
    <>
      <circle cx="12" cy="12" r="9.8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeDasharray="3.5 2" />
      <path d="M12 17.8L11.1 17C8.1 14.3 6.2 12.5 6.2 10.3C6.2 8.5 7.6 7.2 9.3 7.2C10.3 7.2 11.3 7.7 12 8.6C12.7 7.7 13.7 7.2 14.7 7.2C16.4 7.2 17.8 8.5 17.8 10.3C17.8 12.5 15.9 14.3 12.9 17L12 17.8Z" />
    </>
  ),

  // Ristoro, bacche, rinascita, natura
  bacche: (
    <>
      <path d="M12 3C15.5 3 18 5 18.5 8C15.5 8.5 13 7 12 4.5V9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 4.5C9.2 4.5 7.5 5.8 7 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="8" cy="13.5" r="3.4" />
      <circle cx="16" cy="13.5" r="3.4" />
      <circle cx="12" cy="18.2" r="3.4" />
    </>
  ),
  croceRistoro: (
    <>
      <rect x="9.5" y="3" width="5" height="18" rx="1.8" />
      <rect x="3" y="9.5" width="18" height="5" rx="1.8" />
      <circle cx="19" cy="5" r="1.5" />
    </>
  ),
  caliceSupremo: (
    <>
      <path d="M7 6H17V10.5C17 13.3 14.8 15.5 12 15.5C9.2 15.5 7 13.3 7 10.5V6Z" />
      <path d="M12 15.5V20M8 20H16" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M12 1.2L12.8 3.2L14.8 4L12.8 4.8L12 6.5L11.2 4.8L9.2 4L11.2 3.2Z" />
      <path d="M4.5 8.5C4.5 10.8 5.6 12 7 12M19.5 8.5C19.5 10.8 18.4 12 17 12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
  caliceBanchetto: (
    <>
      <path d="M5 7H19L17.5 12.5C16.8 14.6 14.6 16 12 16C9.4 16 7.2 14.6 6.5 12.5L5 7Z" />
      <path d="M12 16V20.5M7.5 20.5H16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8.5 4.5C8.5 3.2 9.5 2.8 9.5 1.8M12 4.5C12 3.2 13 2.8 13 1.8M15.5 4.5C15.5 3.2 16.5 2.8 16.5 1.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  gocciaPura: (
    <>
      <path d="M12 2.5C12 2.5 5.5 10.2 5.5 14.8C5.5 18.4 8.4 21.3 12 21.3C15.6 21.3 18.5 18.4 18.5 14.8C18.5 10.2 12 2.5 12 2.5Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 10L13.1 12.9L16 14L13.1 15.1L12 18L10.9 15.1L8 14L10.9 12.9Z" />
    </>
  ),
  fenice: (
    <>
      <circle cx="12" cy="6.5" r="3.5" fill="none" stroke="currentColor" strokeWidth="2.1" />
      <path d="M12 10V21.5M7 14H17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M3 10.5C5 10.5 6.5 12 7.5 14M21 10.5C19 10.5 17.5 12 16.5 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  frustaSpine: (
    <>
      <path d="M4 19.5C5.5 14 9 13.5 12 11.5C15 9.5 15.5 5.5 19.5 4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="7.5,14.5 5,11.8 9.2,12.5" />
      <polygon points="11.5,12 14.5,14 13,10.2" />
      <polygon points="15.2,7.8 13,5 16.8,6" />
      <circle cx="4" cy="19.5" r="1.8" />
    </>
  ),
  fogliaNatura: (
    <>
      <path d="M20 4C11.5 4 5.5 8.5 5 17.5C5 18.3 5.7 19 6.5 19C15.5 18.5 20 12.5 20 4Z" />
      <path d="M4 20L14.5 9.5" stroke="var(--c-panel, #18141c)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M3.5 20.5L7.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  randelloMagico: (
    <>
      <path d="M4.5 19.5L14.5 9.5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M13 11L17.5 6.5" stroke="currentColor" strokeWidth="4.4" strokeLinecap="round" />
      <path d="M18.5 2L19.4 4.4L21.8 5.3L19.4 6.2L18.5 8.6L17.6 6.2L15.2 5.3L17.6 4.4Z" />
      <circle cx="9.5" cy="6.5" r="1.3" />
    </>
  ),
  spiritoBoschivo: (
    <>
      <path d="M12 11.5C10 6.5 5.5 4.5 3.2 6.8C1.5 8.5 3.5 12.8 8.8 13.5C5 14.5 4.2 17.5 6.2 19C8 20.3 10.5 18.2 12 14.8C13.5 18.2 16 20.3 17.8 19C19.8 17.5 19 14.5 15.2 13.5C20.5 12.8 22.5 8.5 20.8 6.8C18.5 4.5 14 6.5 12 11.5Z" />
      <circle cx="12" cy="6" r="1.8" />
    </>
  ),
  insetto: (
    <>
      <ellipse cx="12" cy="14" rx="4.5" ry="6" />
      <circle cx="12" cy="6.5" r="2.5" />
      <path d="M9.5 4.5L7 2.5M14.5 4.5L17 2.5M7.5 11L3.5 9.5M7.5 14.5L3 15M8 18L4.5 20M16.5 11L20.5 9.5M16.5 14.5L21 15M16 18L19.5 20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
  ragnatela: (
    <>
      <path d="M12 2V22M2 12H22M4.5 4.5L19.5 19.5M19.5 4.5L4.5 19.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <polygon points="12,5 17,7 19,12 17,17 12,19 7,17 5,12 7,7" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <polygon points="12,8.5 14.5,9.5 15.5,12 14.5,14.5 12,15.5 9.5,14.5 8.5,12 9.5,9.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </>
  ),

  // Luce, scintille, oscurità, elementi
  scintille: (
    <>
      <path d="M10 2.5L11.7 8.3L17.5 10L11.7 11.7L10 17.5L8.3 11.7L2.5 10L8.3 8.3Z" />
      <path d="M18.5 13L19.4 15.6L22 16.5L19.4 17.4L18.5 20L17.6 17.4L15 16.5L17.6 15.6Z" />
      <path d="M18 3.5L18.6 5.4L20.5 6L18.6 6.6L18 8.5L17.4 6.6L15.5 6L17.4 5.4Z" />
    </>
  ),
  soleDiurno: (
    <>
      <circle cx="12" cy="12" r="5.2" />
      <path d="M12 1.5V4.5M12 19.5V22.5M1.5 12H4.5M19.5 12H22.5M4.6 4.6L6.8 6.8M17.2 17.2L19.4 19.4M4.6 19.4L6.8 17.2M17.2 6.8L19.4 4.6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    </>
  ),
  oscurita: (
    <>
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 3.5A8.5 8.5 0 1 1 6 18C9.5 17 12 14.8 12 12C12 9.2 9.5 7 6 6A8.4 8.4 0 0 1 12 3.5Z" />
    </>
  ),
  vorticeVento: (
    <>
      <path d="M3 8.5H15.5C17.5 8.5 19 7 19 5.3C19 3.6 17.5 2.5 16 2.5C14.7 2.5 13.8 3.3 13.5 4.3" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M2 13H19C20.8 13 22 14.2 22 15.8C22 17.4 20.8 18.6 19.2 18.6C17.8 18.6 16.9 17.8 16.6 16.8" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M4.5 17.5H12C13.4 17.5 14.5 18.5 14.5 19.8C14.5 21 13.4 22 12.1 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  ondaAcqua: (
    <>
      <path d="M2 14.5C4.5 14.5 6 8 10.5 7C13.5 6.3 15.5 8.5 14 10.5C12.8 12 14.5 14 17.5 14C19.5 14 21 13.2 22 12.2V17.5H2V14.5Z" />
      <path d="M2 20C5 18.5 7.5 21.5 11.5 20C15 18.5 18 21.5 22 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  rocciaTerra: (
    <>
      <polygon points="2,20 9.5,5.5 14.5,14 17,10.5 22,20" />
      <polyline points="9.5,5.5 11,11.5 7.5,14" fill="none" stroke="var(--c-panel, #18141c)" strokeWidth="1.5" strokeLinejoin="round" />
    </>
  ),
  silenzio: (
    <>
      <polygon points="10,6 5.5,9.5 2.5,9.5 2.5,14.5 5.5,14.5 10,18" />
      <path d="M14.5 9.5L20.5 15.5M20.5 9.5L14.5 15.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  lamaFuoco: (
    <>
      <path d="M19.5 3.5L11 12L12.8 13.8L21.3 5.3L19.5 3.5Z" />
      <path d="M9.5 10.5L14 15L12.5 16.5L10.8 14.8L5.5 20.2L3.8 18.5L9.2 13.2L7.5 11.5Z" />
      <path d="M8.5 3C7.5 5.2 5.5 6 5.5 8.5C5.5 10.2 6.8 11.5 8.5 11.5C10.2 11.5 11.5 10.2 11.5 8.5C11.5 6.8 10 5.5 8.5 3Z" />
    </>
  ),

  // Protezione, antimagia, furtività, movimento, portali
  scudoElementale: (
    <>
      <path d="M12 1.8L3.5 5.5V11.2C3.5 16.4 7.1 21.1 12 22.4C16.9 21.1 20.5 16.4 20.5 11.2V5.5L12 1.8Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="12,6.5 16,12 12,17.5 8,12" />
    </>
  ),
  runaSpezzata: (
    <>
      <path d="M11 2.5L4.5 10.5L9.5 12.2L11 2.5Z" />
      <path d="M13 21.5L19.5 13.5L14.5 11.8L13 21.5Z" />
      <path d="M3.5 18.5L20.5 5.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="5.5" cy="5.5" r="1.4" />
      <circle cx="18.5" cy="18.5" r="1.4" />
    </>
  ),
  ormeFurtive: (
    <>
      <ellipse cx="7.5" cy="14.5" rx="2.7" ry="4.5" transform="rotate(-12 7.5 14.5)" />
      <circle cx="6.2" cy="8.2" r="1.5" />
      <ellipse cx="16.2" cy="10.2" rx="2.7" ry="4.5" transform="rotate(-12 16.2 10.2)" />
      <circle cx="14.9" cy="4" r="1.5" />
      <path d="M3 21H21" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2.5 2.5" strokeLinecap="round" />
    </>
  ),
  cateneSpezzate: (
    <>
      <path d="M9.5 14.5L6.7 17.3C5.3 18.7 3.1 18.7 1.8 17.3C0.5 16 0.5 13.8 1.8 12.5L4.6 9.7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M14.5 9.5L17.3 6.7C18.7 5.3 20.9 5.3 22.2 6.7C23.5 8 23.5 10.2 22.2 11.5L19.4 14.3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M9.5 4.5L10.8 7.8M14.5 19.5L13.2 16.2M4.5 4.5L7.5 7.5M16.5 16.5L19.5 19.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </>
  ),
  aliVolo: (
    <path d="M21 4C14.5 4 9 7.2 6.2 12.2C5 14.3 4.5 16.8 3 19.5L5.2 20.5C6.5 18.2 8.2 16.8 10.8 16.5C14.5 16.1 17.8 14 19.2 10.8H14.5C17.2 9.4 19.8 7.2 21 4Z" />
  ),
  stivaleRapido: (
    <>
      <path d="M9 4H14.5V12.5L19.5 14.5C20.5 15 21 16 21 17.2V19.5H6.5V14L9 11.5V4Z" />
      <path d="M2 7.5H6.5M1.5 11H5.5M3 14.5H5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  portale: (
    <>
      <ellipse cx="12" cy="12" rx="7.5" ry="9.8" fill="none" stroke="currentColor" strokeWidth="2" />
      <ellipse cx="12" cy="12" rx="4.2" ry="6.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 1.8" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),

  // Trasmutazione, tempo, ingranaggi, gravità, forza
  farfalla: (
    <>
      <path d="M12 10.5C10.2 5.8 5.2 3.2 3 5.8C1.2 8 3.2 12.2 8.5 12.8C4.8 13.6 3.8 17.2 6 19C8.2 20.8 10.8 18 12 14.2C13.2 18 15.8 20.8 18 19C20.2 17.2 19.2 13.6 15.5 12.8C20.8 12.2 22.8 8 21 5.8C18.8 3.2 13.8 5.8 12 10.5Z" />
      <path d="M12 6.5V18M10.5 4.2L12 6.5L13.5 4.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  clessidra: (
    <>
      <path d="M5.5 3H18.5M5.5 21H18.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M7 3V6.5C7 9.2 9.8 11 12 12C9.8 13 7 14.8 7 17.5V21H17V17.5C17 14.8 14.2 13 12 12C14.2 11 17 9.2 17 6.5V3" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <polygon points="9,6 15,6 12,9.8" />
      <polygon points="9,19.5 15,19.5 12,15.5" />
    </>
  ),
  ingranaggio: (
    <>
      <circle cx="12" cy="12" r="3.4" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 2.5L13.6 5.2L16.7 4.4L16.9 7.5L19.8 8.8L18.5 11.7L20.5 14.1L17.9 15.8L18.2 19L15.1 19.2L13.8 21.8L12 19.8L10.2 21.8L8.9 19.2L5.8 19L6.1 15.8L3.5 14.1L5.5 11.7L4.2 8.8L7.1 7.5L7.3 4.4L10.4 5.2Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </>
  ),
  gravita: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.5V6.5M9.2 5L12 2.2L14.8 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 21.5V17.5M9.2 19L12 21.8L14.8 19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  lamaSpirituale: (
    <>
      <path d="M12 2L14.8 6.5L13.6 15.5H10.4L9.2 6.5L12 2Z" />
      <rect x="7" y="15.5" width="10" height="2.4" rx="1" />
      <rect x="10.7" y="17.8" width="2.6" height="4" rx="1" />
      <circle cx="5" cy="7" r="1.2" />
      <circle cx="19" cy="7" r="1.2" />
    </>
  ),

  // Divinazione e sensi
  bussola: (
    <>
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <polygon points="12,5 14.6,12 12,11 9.4,12" />
      <polygon points="12,19 14.6,12 12,13 9.4,12" opacity="0.45" />
      <circle cx="12" cy="12" r="1.3" />
    </>
  ),
  stellaGuida: (
    <>
      <path d="M12 1.8L14.3 9.7L22.2 12L14.3 14.3L12 22.2L9.7 14.3L1.8 12L9.7 9.7Z" />
      <circle cx="12" cy="12" r="5.8" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
    </>
  ),
  sferaCristallo: (
    <>
      <circle cx="12" cy="10" r="7.2" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M8.5 7.5A4.2 4.2 0 0 1 12.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M7.5 18.2H16.5L18 21H6L7.5 18.2Z" />
    </>
  ),
  occhioArcano: (
    <>
      <path d="M1.8 12.8C4 8.5 7.8 6.2 12 6.2C16.2 6.2 20 8.5 22.2 12.8C20 17.1 16.2 19.4 12 19.4C7.8 19.4 4 17.1 1.8 12.8Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="12" cy="12.8" r="3.4" />
      <path d="M12 2.2V4.5M6.5 3.6L7.8 5.5M17.5 3.6L16.2 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  bersaglioTraccia: (
    <>
      <circle cx="12" cy="12" r="7.2" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="2.4" />
      <path d="M12 2V5.5M12 18.5V22M2 12H5.5M18.5 12H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  pergamenaAntica: (
    <>
      <path d="M6 3.5H18C19.4 3.5 20.5 4.6 20.5 6C20.5 7.4 19.4 8.5 18 8.5H17.5V16.5C17.5 18.7 15.7 20.5 13.5 20.5H5.5C4.1 20.5 3 19.4 3 18C3 16.6 4.1 15.5 5.5 15.5H6V3.5Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M9 8H14.5M9 11.5H14.5M9 15H12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
  telepatia: (
    <>
      <circle cx="9.5" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="9.5" cy="12" r="1.6" />
      <path d="M15.8 8.2C17.6 10.2 17.6 13.8 15.8 15.8M18.6 5.5C21.6 8.9 21.6 15.1 18.6 18.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </>
  ),

  // Ammaliamento, controllo, illusione, necromanzia
  fascino: (
    <>
      <path d="M12 12C12 10.3 13.4 9 15 9C17.2 9 18.8 10.8 18.8 13C18.8 16.2 16 18.8 12.5 18.8C8.2 18.8 5 15.4 5 11.2C5 6.4 8.8 3 13.5 3C16.8 3 19.5 4.8 20.8 7.4" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="12" cy="12" r="1.7" />
    </>
  ),
  coronaMentale: (
    <>
      <path d="M3 17.5L5.2 7.5L9.8 12L12 5.5L14.2 12L18.8 7.5L21 17.5H3Z" />
      <rect x="4" y="19" width="16" height="2.2" rx="1" />
    </>
  ),
  catenaMente: (
    <>
      <rect x="5.5" y="10.5" width="13" height="10" rx="2.2" />
      <path d="M8.5 10.5V7.5A3.5 3.5 0 0 1 15.5 7.5V10.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12" cy="15.2" r="1.5" fill="var(--c-panel, #18141c)" />
    </>
  ),
  sonno: (
    <>
      <path d="M13.5 4.2A8 8 0 1 0 19.8 16.5A6.5 6.5 0 1 1 13.5 4.2Z" />
      <path d="M15.5 5H20L15.5 9.5H20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  maschera: (
    <>
      <path d="M3.5 5.5C7 4.2 17 4.2 20.5 5.5V12C20.5 16.8 16.8 20.2 12 21.5C7.2 20.2 3.5 16.8 3.5 12V5.5Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="8.8" cy="11" rx="1.8" ry="1.3" />
      <ellipse cx="15.2" cy="11" rx="1.8" ry="1.3" />
      <path d="M9 15.6C10.5 17 13.5 17 15 15.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  invisibilita: (
    <>
      <path d="M12 3.5C8 3.5 5.5 6.5 5.5 10.5V20L8.2 18L10.5 20L12 18.5L13.5 20L15.8 18L18.5 20V10.5C18.5 6.5 16 3.5 12 3.5Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeDasharray="3.2 2" strokeLinejoin="round" />
      <circle cx="9.8" cy="10.5" r="1.2" />
      <circle cx="14.2" cy="10.5" r="1.2" />
    </>
  ),
  paura: (
    <>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="8.8" cy="9.8" r="1.5" />
      <circle cx="15.2" cy="9.8" r="1.5" />
      <ellipse cx="12" cy="16" rx="2.6" ry="3.2" />
    </>
  ),
  occhioBarrato: (
    <>
      <path d="M2 12C4.2 8 7.8 5.8 12 5.8C16.2 5.8 19.8 8 22 12C19.8 16 16.2 18.2 12 18.2C7.8 18.2 4.2 16 2 12Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M3.5 20.5L20.5 3.5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
    </>
  ),
  teschioVoce: (
    <>
      <path d="M9.5 4.2C6.4 4.2 4 6.6 4 9.8C4 12 5.2 13.8 7 14.8V17.8H12V14.8C13.8 13.8 15 12 15 9.8C15 6.6 12.6 4.2 9.5 4.2ZM7.4 10.6A1.3 1.3 0 1 1 7.4 8A1.3 1.3 0 0 1 7.4 10.6ZM11.6 10.6A1.3 1.3 0 1 1 11.6 8A1.3 1.3 0 0 1 11.6 10.6Z" />
      <path d="M17.5 8C19 9.5 19 12.5 17.5 14M20.2 5.8C22.4 8.5 22.4 13.5 20.2 16.2" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </>
  ),
};

// --- RUNIC GLYPHS SVG (Glifi Esoterici per Patrono, Debito e Araldi del Segreto) ---
const SVG_RUNIC_GLYPHS = {
  // Runa del Disfacimento / Debito del Patrono: Esagono sacro con assi incisi
  debito: (
    <>
      <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  // Sigillo dell'Occhio Onnisciente (Araldi del Segreto / Patrono / Maschera / Visione)
  occhio: (
    <>
      <path d="M12 4.5C7 4.5 2.73 7.61 1 12C2.73 16.39 7 19.5 12 19.5C17 19.5 21.27 16.39 23 12C21.27 7.61 17 4.5 12 4.5Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
    </>
  ),
  // Sigillo di Sangue / Patto Oscuro (Nodo runico con anello di contenimento)
  patto: (
    <>
      <line x1="4" y1="4" x2="20" y2="20" stroke="currentColor" strokeWidth="1.8" />
      <line x1="20" y1="4" x2="4" y2="20" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <polygon points="12,6 18,16 6,16" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </>
  ),
  // Salvezza Arcana / "Non Questa Volta" / Scudo Eldritch
  salvezza: (
    <>
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <polygon points="12,4 19,17 5,17" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12.5" r="2" fill="currentColor" />
    </>
  ),
};

/** Dimensione standard universale per tutti i badge icona nelle sezioni della scheda */
export const DIMENSIONE_ICONA_SEZIONE = 22;

/** Palette cromatica tematica in base all'elemento del danno */
export const PALETTE_ELEMENTI = {
  fuoco: {
    color: '#ff6b35',
    bg: 'rgba(255, 107, 53, 0.14)',
    border: 'rgba(255, 107, 53, 0.42)',
    glow: 'rgba(255, 107, 53, 0.45)',
  },
  freddo: {
    color: '#00d2d3',
    bg: 'rgba(0, 210, 211, 0.14)',
    border: 'rgba(0, 210, 211, 0.42)',
    glow: 'rgba(0, 210, 211, 0.45)',
  },
  fulmine: {
    color: '#fed330',
    bg: 'rgba(254, 211, 48, 0.14)',
    border: 'rgba(254, 211, 48, 0.42)',
    glow: 'rgba(254, 211, 48, 0.45)',
  },
  tuono: {
    color: '#45aaf2',
    bg: 'rgba(69, 170, 242, 0.14)',
    border: 'rgba(69, 170, 242, 0.42)',
    glow: 'rgba(69, 170, 242, 0.45)',
  },
  acido: {
    color: '#26de81',
    bg: 'rgba(38, 222, 129, 0.14)',
    border: 'rgba(38, 222, 129, 0.42)',
    glow: 'rgba(38, 222, 129, 0.45)',
  },
  veleno: {
    color: '#20bf6b',
    bg: 'rgba(32, 191, 107, 0.14)',
    border: 'rgba(32, 191, 107, 0.42)',
    glow: 'rgba(32, 191, 107, 0.45)',
  },
  necrotico: {
    color: '#a55eea',
    bg: 'rgba(165, 94, 234, 0.14)',
    border: 'rgba(165, 94, 234, 0.42)',
    glow: 'rgba(165, 94, 234, 0.45)',
  },
  radioso: {
    color: '#f7b731',
    bg: 'rgba(247, 183, 49, 0.14)',
    border: 'rgba(247, 183, 49, 0.42)',
    glow: 'rgba(247, 183, 49, 0.45)',
  },
  forza: {
    color: '#d980fa',
    bg: 'rgba(217, 128, 250, 0.14)',
    border: 'rgba(217, 128, 250, 0.42)',
    glow: 'rgba(217, 128, 250, 0.45)',
  },
  psichico: {
    color: '#fc5c65',
    bg: 'rgba(252, 92, 101, 0.14)',
    border: 'rgba(252, 92, 101, 0.42)',
    glow: 'rgba(252, 92, 101, 0.45)',
  },
  cura: {
    color: '#38ef7d',
    bg: 'rgba(56, 239, 125, 0.14)',
    border: 'rgba(56, 239, 125, 0.42)',
    glow: 'rgba(56, 239, 125, 0.45)',
  },
  ristoro: {
    color: '#2ed573',
    bg: 'rgba(46, 213, 115, 0.14)',
    border: 'rgba(46, 213, 115, 0.42)',
    glow: 'rgba(46, 213, 115, 0.45)',
  },
  natura: {
    color: '#4cd137',
    bg: 'rgba(76, 209, 55, 0.14)',
    border: 'rgba(76, 209, 55, 0.42)',
    glow: 'rgba(76, 209, 55, 0.45)',
  },
  fata: {
    color: '#7bed9f',
    bg: 'rgba(123, 237, 159, 0.14)',
    border: 'rgba(123, 237, 159, 0.44)',
    glow: 'rgba(123, 237, 159, 0.45)',
  },
  evocazione: {
    color: '#ffa502',
    bg: 'rgba(255, 165, 2, 0.14)',
    border: 'rgba(255, 165, 2, 0.42)',
    glow: 'rgba(255, 165, 2, 0.45)',
  },
  sole: {
    color: '#ffd32a',
    bg: 'rgba(255, 211, 42, 0.15)',
    border: 'rgba(255, 211, 42, 0.45)',
    glow: 'rgba(255, 211, 42, 0.48)',
  },
  divino: {
    color: '#f6b93b',
    bg: 'rgba(246, 185, 59, 0.14)',
    border: 'rgba(246, 185, 59, 0.42)',
    glow: 'rgba(246, 185, 59, 0.45)',
  },
  lunare: {
    color: '#c8d6e5',
    bg: 'rgba(200, 214, 229, 0.14)',
    border: 'rgba(200, 214, 229, 0.42)',
    glow: 'rgba(200, 214, 229, 0.4)',
  },
  acqua: {
    color: '#00cec9',
    bg: 'rgba(0, 206, 201, 0.14)',
    border: 'rgba(0, 206, 201, 0.42)',
    glow: 'rgba(0, 206, 201, 0.45)',
  },
  vento: {
    color: '#70a1ff',
    bg: 'rgba(112, 161, 255, 0.14)',
    border: 'rgba(112, 161, 255, 0.42)',
    glow: 'rgba(112, 161, 255, 0.45)',
  },
  terra: {
    color: '#e1b12c',
    bg: 'rgba(225, 177, 44, 0.14)',
    border: 'rgba(225, 177, 44, 0.42)',
    glow: 'rgba(225, 177, 44, 0.42)',
  },
  protezione: {
    color: '#4bcffa',
    bg: 'rgba(75, 207, 250, 0.14)',
    border: 'rgba(75, 207, 250, 0.42)',
    glow: 'rgba(75, 207, 250, 0.45)',
  },
  antimagia: {
    color: '#e056fd',
    bg: 'rgba(224, 86, 253, 0.14)',
    border: 'rgba(224, 86, 253, 0.44)',
    glow: 'rgba(224, 86, 253, 0.48)',
  },
  furtivo: {
    color: '#55efc4',
    bg: 'rgba(85, 239, 196, 0.14)',
    border: 'rgba(85, 239, 196, 0.42)',
    glow: 'rgba(85, 239, 196, 0.42)',
  },
  movimento: {
    color: '#1e90ff',
    bg: 'rgba(30, 144, 255, 0.14)',
    border: 'rgba(30, 144, 255, 0.42)',
    glow: 'rgba(30, 144, 255, 0.45)',
  },
  trasmutazione: {
    color: '#c56cf0',
    bg: 'rgba(197, 108, 240, 0.14)',
    border: 'rgba(197, 108, 240, 0.42)',
    glow: 'rgba(197, 108, 240, 0.45)',
  },
  divinazione: {
    color: '#18dcff',
    bg: 'rgba(24, 220, 255, 0.14)',
    border: 'rgba(24, 220, 255, 0.42)',
    glow: 'rgba(24, 220, 255, 0.45)',
  },
  caccia: {
    color: '#0fb9b1',
    bg: 'rgba(15, 185, 177, 0.14)',
    border: 'rgba(15, 185, 177, 0.42)',
    glow: 'rgba(15, 185, 177, 0.45)',
  },
  ammaliamento: {
    color: '#fd79a8',
    bg: 'rgba(253, 121, 168, 0.14)',
    border: 'rgba(253, 121, 168, 0.42)',
    glow: 'rgba(253, 121, 168, 0.45)',
  },
  controllo: {
    color: '#eb3b5a',
    bg: 'rgba(235, 59, 90, 0.14)',
    border: 'rgba(235, 59, 90, 0.42)',
    glow: 'rgba(235, 59, 90, 0.45)',
  },
  illusione: {
    color: '#a29bfe',
    bg: 'rgba(162, 155, 254, 0.14)',
    border: 'rgba(162, 155, 254, 0.42)',
    glow: 'rgba(162, 155, 254, 0.45)',
  },
  ombra: {
    color: '#778beb',
    bg: 'rgba(119, 139, 235, 0.14)',
    border: 'rgba(119, 139, 235, 0.42)',
    glow: 'rgba(119, 139, 235, 0.42)',
  },
  portale: {
    color: '#be2edd',
    bg: 'rgba(190, 46, 221, 0.14)',
    border: 'rgba(190, 46, 221, 0.42)',
    glow: 'rgba(190, 46, 221, 0.45)',
  },
  arcanoTrucchetto: {
    color: '#70a1ff',
    bg: 'rgba(112, 161, 255, 0.14)',
    border: 'rgba(112, 161, 255, 0.42)',
    glow: 'rgba(112, 161, 255, 0.45)',
  },
  arcanoIncantesimo: {
    color: 'var(--c-gold, #d4a017)',
    bg: 'rgba(212, 160, 23, 0.12)',
    border: 'rgba(212, 160, 23, 0.35)',
    glow: 'rgba(212, 160, 23, 0.4)',
  },
  base: {
    color: 'var(--c-gold, #d4a017)',
    bg: 'rgba(212, 160, 23, 0.12)',
    border: 'rgba(212, 160, 23, 0.35)',
    glow: 'rgba(212, 160, 23, 0.3)',
  },
};

/**
 * Determina icona e palette cromatica di un incantesimo delegando alla mappa
 * dati per-spell `iconaPerIncantesimo` (override per effetto reale della singola
 * spell, con fallback a tipo di danno/cura e scuola di magia).
 */
export function determinaInfoMagica(nome = '', opzioni = {}) {
  const { tipo = '', isCantrip: isCantripProp, livello, tipoDanno = '', scuola = '', cat = '' } = opzioni;
  const { chiave, tema, isCantrip } = iconaPerIncantesimo(nome, {
    tipo,
    isCantrip: isCantripProp,
    livello,
    tipoDanno,
    scuola,
    cat,
  });

  const stile = PALETTE_ELEMENTI[tema] || PALETTE_ELEMENTI.base;

  return {
    isCantrip,
    elemento: tema,
    chiave,
    colore: stile.color,
    bg: stile.bg,
    border: stile.border,
    glow: stile.glow,
  };
}

/**
 * Seleziona la chiave dell'icona corretta per un attacco, incantesimo, potere o azione.
 * Segue la logica gerarchica:
 * 0. Pozioni e consumabili analoghi (Ampolla)
 * 1. Incantesimi e trucchetti (mappa dati per-spell in `iconeIncantesimi.js`)
 * 2. Cure / Guarigione non-magiche (Cuore)
 * 3. Reazioni e Difese non-magiche (Scudo)
 * 4. Tratti di Classe / Privilegi
 * 5. Armi e Attacchi marziali
 */
export function getChiaveIcona(nome = '', tipo = '', isSpell = false, cat = '', opzioni = {}) {
  const n = String(nome || '').toLowerCase();
  const t = String(tipo || '').toLowerCase();
  const c = String(cat || '').toLowerCase();

  // 0. Pozioni e consumabili analoghi: sempre icona pozione (ampolla), prima di cure/difese/armi.
  if (t === 'pozione' || (!isSpell && ePozioneOConsumabile(nome, cat))) {
    return 'pozione';
  }

  // 1. Incantesimi e trucchetti: usa la mappa dati per-spell prima delle euristiche generiche
  // (evita falsi positivi come "Colpo Accurato" che contiene "cura" o reazioni magiche tutte uguali).
  const isMagia = isSpell || /incantesimo|trucchetto|cantrip|magia/i.test(t) || /magia/i.test(c) || !!datiIncantesimo(nome);
  if (isMagia) {
    const infoM = determinaInfoMagica(nome, { tipo, isSpell: true, cat, ...opzioni });
    return infoM.chiave;
  }

  // 2. Cure e Ripristino Vita non-magiche -> Cuore
  if (/cura|ferite|guarig|healing|heal|vitalit|riposo|second.*wind|ripresa.*fiato|imposizione.*mani|lay.*on.*hands|elisir.*vita|pozione.*guarig/i.test(n)) {
    return 'cura';
  }

  // 3. Reazioni e difese non-magiche
  if (cat === 'Reazione' || c === 'reazione' || /scudo|parata|schivata|difesa|reazione|intercetta|protezione|bastione/i.test(n)) {
    return 'scudo';
  }

  // 4. Tratti di Classe / Privilegi
  if (t === 'privilegio' || t === 'tratto' || t === 'talento' || c === 'privilegio' || c === 'tratto') {
    if (/zampa|forma.*selvat|istinto|bestia|animale/i.test(n)) return 'bestia';
    if (/arcano|magia|incantatore/i.test(n)) return 'arcano';
    if (/furtiv|assassin|scassin|ladro/i.test(n)) return 'pugnale';
    return 'stella';
  }

  // 5. Armi e attacchi marziali
  if (/spadone|spada a due mani|greatsword|claymore/i.test(n)) return 'spadone';
  if (/stocco|scimitarra|rapier|spada corta|shortsword/i.test(n)) return 'stocco';
  if (/pugnale|daga|coltello|dagger/i.test(n)) return 'pugnale';
  if (/ascia|bipenne|accetta|greataxe|battleaxe|handaxe/i.test(n)) return 'ascia';
  if (/martello|maglio|mazza|warhammer|maul|mace/i.test(n)) return 'martello';
  if (/lancia|picca|alabarda|falcione|tridente|spear|halberd|pike/i.test(n)) return 'lancia';
  if (/balestra|crossbow/i.test(n)) return 'balestra';
  if (/arco|bow|freccia/i.test(n)) return 'arco';
  if (/bastone|randello|quarterstaff|club/i.test(n)) return 'bastone';
  if (/pozione|ampolla|potion/i.test(n)) return 'pozione';

  // 6. Default per tipo
  if (tipo === 'pozione') return 'pozione';
  if (tipo === 'pergamena') return 'pergamena';
  if (tipo === 'tattica' || tipo === 'manovra') return 'stocco';
  if (tipo === 'stile' || tipo === 'armatura' || tipo === 'scudo') return 'scudo';

  return 'spadeIncrociate';
}

/**
 * IconaAzione: Renderizza l'icona Game-Icons.net in formato SVG puro ad alta risoluzione,
 * racchiusa in un elegante micro-badge con finitura dorata/scura di dimensione uniforme (22px).
 */
export function IconaAzione({
  nome = '',
  tipo = '',
  isSpell = false,
  isCantrip: isCantripProp,
  livello,
  tipoDanno = '',
  scuola = '',
  tipoFonte = '',
  cat = '',
  dimensione = DIMENSIONE_ICONA_SEZIONE,
  stileBadge = true,
  glow = false,
  style = {},
  className = '',
}) {
  // Determina se è una pozione/consumabile (non va mai scambiata per incantesimo o arma)
  const isPozione = !isSpell && (String(tipo || '').toLowerCase() === 'pozione' || ePozioneOConsumabile(nome, cat));
  // Determina se è magia (incantesimo o trucchetto)
  const isMagia = !isPozione && (isSpell || /incantesimo|trucchetto|cantrip|magia/i.test(tipo) || /magia/i.test(cat) || !!datiIncantesimo(nome));

  // Poteri NON-incantesimo Araldi / Debito / Patrono / Invocazione: usa il Glifo Runico.
  // Le spell della Lista ampliata Araldi usano invece la propria icona spell dedicata
  // (con bordo/bagliore ambra Araldi) così non condividono tutte lo stesso occhio.
  if (
    !isMagia && (
      tipoFonte === 'araldi' ||
      /debito|patrono|araldi|maschera|invocaz|supplica|patto|eldritch|fattucchiere|warlock|visione|occhio|lama.*iettatrice|maledizione/i.test(nome) ||
      /patrono|warlock|invocaz/i.test(tipo)
    )
  ) {
    return (
      <IconaRunica
        nome={nome}
        isAraldi={tipoFonte === 'araldi' || /araldi/i.test(nome)}
        dimensione={dimensione}
        stileBadge={stileBadge}
        glow={true}
        style={style}
        className={className}
      />
    );
  }

  let chiave = 'spadeIncrociate';
  let coloreIcona = 'var(--c-gold, #d4a017)';
  let bgBadge = 'rgba(212, 160, 23, 0.12)';
  let borderBadge = 'rgba(212, 160, 23, 0.35)';
  let usaGlow = glow;

  if (isPozione) {
    chiave = 'pozione';
    const nl = String(nome || '').toLowerCase();
    const pKey = /guarig|cura|healing|vitalit|salute/i.test(nl) ? 'cura'
      : /freddo|ghiaccio|acqua|cold|water/i.test(nl) ? 'freddo'
      : /fuoco|fire/i.test(nl) ? 'fuoco'
      : /veleno|antitoss|antidot|acido|poison|acid/i.test(nl) ? 'veleno'
      : null;
    if (pKey && PALETTE_ELEMENTI[pKey]) {
      const p = PALETTE_ELEMENTI[pKey];
      coloreIcona = p.color;
      bgBadge = p.bg;
      borderBadge = p.border;
    }
  } else if (isMagia) {
    const infoM = determinaInfoMagica(nome, { tipo, isSpell: true, isCantrip: isCantripProp, livello, tipoDanno, scuola, cat });
    chiave = infoM.chiave;
    coloreIcona = infoM.colore;
    bgBadge = infoM.bg;
    borderBadge = tipoFonte === 'araldi' ? 'rgba(255, 159, 26, 0.72)' : infoM.border;
    if (tipoFonte === 'araldi') usaGlow = true;
  } else {
    chiave = getChiaveIcona(nome, tipo, false, cat, { tipoDanno });
    const rawTD = String(tipoDanno || '').toLowerCase();
    if (rawTD && PALETTE_ELEMENTI[rawTD]) {
      const p = PALETTE_ELEMENTI[rawTD];
      coloreIcona = p.color;
      bgBadge = p.bg;
      borderBadge = p.border;
    } else if (chiave === 'cura') {
      const p = PALETTE_ELEMENTI.cura;
      coloreIcona = p.color;
      bgBadge = p.bg;
      borderBadge = p.border;
    }
  }

  const svgContent = SVG_GAME_ICONS[chiave] || SVG_GAME_ICONS.spadeIncrociate;

  const innerSvg = (
    <svg
      viewBox="0 0 24 24"
      width={Math.round(dimensione * 0.72)}
      height={Math.round(dimensione * 0.72)}
      fill="currentColor"
      style={{
        display: 'block',
        color: coloreIcona,
        transition: 'transform 0.15s ease',
      }}
      aria-hidden="true"
    >
      {svgContent}
    </svg>
  );

  if (!stileBadge) {
    return (
      <span
        className={`icona-fantasy-plain ${className}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: dimensione,
          height: dimensione,
          minWidth: dimensione,
          minHeight: dimensione,
          maxWidth: dimensione,
          maxHeight: dimensione,
          boxSizing: 'border-box',
          color: coloreIcona,
          ...style,
        }}
      >
        {innerSvg}
      </span>
    );
  }

  return (
    <span
      className={`icona-fantasy-badge ${className}`}
      data-icona={chiave}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: dimensione,
        height: dimensione,
        minWidth: dimensione,
        minHeight: dimensione,
        maxWidth: dimensione,
        maxHeight: dimensione,
        boxSizing: 'border-box',
        borderRadius: 6,
        background: bgBadge,
        border: `1px solid ${borderBadge}`,
        boxShadow: usaGlow ? `0 0 8px ${borderBadge}` : '0 1px 3px rgba(0,0,0,0.25)',
        flexShrink: 0,
        verticalAlign: 'middle',
        ...style,
      }}
    >
      {innerSvg}
    </span>
  );
}

/**
 * IconaRunica: Glifi geometrici esoterici con bagliore arcano ciano/smeraldo/viola
 * ideati specificamente per i Poteri del Patrono, Debito e Araldi del Segreto.
 */
export function IconaRunica({
  nome = '',
  isAraldi = false,
  dimensione = DIMENSIONE_ICONA_SEZIONE,
  stileBadge = true,
  glow = true,
  style = {},
  className = '',
}) {
  const n = String(nome || '').toLowerCase();
  let glyphKey = 'patto';
  if (/debito|sacrificio|disfacimento/i.test(n)) glyphKey = 'debito';
  else if (/occhio|visione|segreto|maschera|araldi|patrono|warlock|invocaz|supplica|patto|eldritch|lama.*iettatrice/i.test(n) || isAraldi) glyphKey = 'occhio';
  else if (/non questa volta|salvezza|resurrezione|sopravvissuto/i.test(n)) glyphKey = 'salvezza';

  const svgContent = SVG_RUNIC_GLYPHS[glyphKey] || SVG_RUNIC_GLYPHS.patto;

  // L'occhio del Patrono e le rune esoteriche devono risaltare luminose e vibranti
  let coloreRunico = '#00f5ff';
  let bgRunico = 'rgba(0, 245, 255, 0.18)';
  let borderRunico = 'rgba(0, 245, 255, 0.65)';
  let glowShadow = '0 0 10px rgba(0, 245, 255, 0.65), inset 0 0 4px rgba(0, 245, 255, 0.3)';
  let dropFilter = 'drop-shadow(0 0 4px rgba(0, 245, 255, 0.9))';

  if (isAraldi || /araldi/i.test(n)) {
    // Ambra aranciata solare brillante ed elettrizzante per gli Araldi del Segreto
    coloreRunico = '#ff9f1a';
    bgRunico = 'rgba(255, 159, 26, 0.18)';
    borderRunico = 'rgba(255, 159, 26, 0.70)';
    glowShadow = '0 0 10px rgba(255, 159, 26, 0.65), inset 0 0 4px rgba(255, 159, 26, 0.3)';
    dropFilter = 'drop-shadow(0 0 4px rgba(255, 159, 26, 0.92))';
  } else if (glyphKey === 'debito') {
    coloreRunico = '#ff5252';
    bgRunico = 'rgba(255, 82, 82, 0.18)';
    borderRunico = 'rgba(255, 82, 82, 0.65)';
    glowShadow = '0 0 10px rgba(255, 82, 82, 0.65), inset 0 0 4px rgba(255, 82, 82, 0.3)';
    dropFilter = 'drop-shadow(0 0 4px rgba(255, 82, 82, 0.9))';
  }

  const innerSvg = (
    <svg
      viewBox="0 0 24 24"
      width={Math.round(dimensione * 0.72)}
      height={Math.round(dimensione * 0.72)}
      fill="currentColor"
      style={{
        display: 'block',
        color: coloreRunico,
        filter: glow ? dropFilter : 'none',
      }}
      aria-hidden="true"
    >
      {svgContent}
    </svg>
  );

  if (!stileBadge) {
    return (
      <span
        className={`icona-runica-plain ${className}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: dimensione,
          height: dimensione,
          minWidth: dimensione,
          minHeight: dimensione,
          maxWidth: dimensione,
          maxHeight: dimensione,
          boxSizing: 'border-box',
          color: coloreRunico,
          ...style,
        }}
      >
        {innerSvg}
      </span>
    );
  }

  return (
    <span
      className={`icona-runica-badge ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: dimensione,
        height: dimensione,
        minWidth: dimensione,
        minHeight: dimensione,
        maxWidth: dimensione,
        maxHeight: dimensione,
        boxSizing: 'border-box',
        borderRadius: 6,
        background: bgRunico,
        border: `1px solid ${borderRunico}`,
        boxShadow: glow ? glowShadow : '0 1px 3px rgba(0,0,0,0.3)',
        flexShrink: 0,
        verticalAlign: 'middle',
        ...style,
      }}
    >
      {innerSvg}
    </span>
  );
}

/**
 * IconaOggetto: Icona per l'inventario (pozioni, armature, armi, monete, pergamene).
 */
export function IconaOggetto({
  nome = '',
  categoria = '',
  dimensione = DIMENSIONE_ICONA_SEZIONE,
  stileBadge = true,
  style = {},
}) {
  const n = String(nome || '').toLowerCase();
  const c = String(categoria || '').toLowerCase();

  let chiave = 'spadone';
  if (ePozioneOConsumabile(nome, categoria)) chiave = 'pozione';
  else if (c === 'pergamena' || /pergamena|scroll|tomo|libro|documento/i.test(n)) chiave = 'pergamena';
  else if (c === 'armatura' || c === 'scudo' || /scudo|armatura|corazza|elmo/i.test(n)) chiave = 'scudo';
  else if (c === 'arma' || /spada|arco|balestra|daga|ascia|martello|lancia/i.test(n)) {
    chiave = getChiaveIcona(nome, 'arma');
  }

  return (
    <IconaAzione
      nome={nome}
      tipo={chiave || categoria}
      dimensione={dimensione}
      stileBadge={stileBadge}
      style={style}
    />
  );
}

/**
 * Rimuove caratteri emoji Unicode da una stringa.
 */
export function rimuoviEmoji(str = '') {
  return String(str || '')
    // eslint-disable-next-line no-misleading-character-class
    .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE00}-\u{FE0F}\u{1FA00}-\u{1FAFF}]/gu, '')
    .trim();
}

/**
 * IconaUI: Renderizza le icone vettoriali per bottoni di navigazione,
 * menu, combat tracker e azioni di sistema (zero emoticon cheap).
 */
export function IconaUI({
  nome = '',
  dimensione = 16,
  color = 'currentColor',
  style = {},
  className = '',
}) {
  const alias = {
    combat: 'spadeIncrociate',
    spade: 'spadeIncrociate',
    dadi: 'dado',
    cerca: 'lente',
    compendio: 'lente',
    diario: 'pergamena',
    cloud: 'nuvola',
    sync: 'nuvola',
    audio: 'audio',
    notifiche: 'campana',
    levelup: 'levelUp',
    elimina: 'cestino',
    trash: 'cestino',
    vita: 'cuore',
    pf: 'cuore',
    hp: 'cuore',
    morte: 'teschio',
    nemico: 'teschio',
    pg: 'mago',
    alleato: 'bestia',
    zampa: 'bestia',
  };

  const chiaveEffettiva = alias[nome] || (nome in SVG_GAME_ICONS ? nome : 'spadeIncrociate');
  const svgContent = SVG_GAME_ICONS[chiaveEffettiva] || SVG_GAME_ICONS.spadeIncrociate;

  return (
    <svg
      viewBox="0 0 24 24"
      width={dimensione}
      height={dimensione}
      fill="currentColor"
      className={`icona-ui ${className}`}
      style={{
        display: 'inline-block',
        verticalAlign: '-0.15em',
        flexShrink: 0,
        color: color,
        ...style,
      }}
      aria-hidden="true"
    >
      {svgContent}
    </svg>
  );
}

/**
 * IconaModalInfo: Renderizza l'icona tematica da mostrare nell'header del popup/nuvoletta
 * di dettaglio (azioni, incantesimi, oggetti, tratti) sostituendo ogni emoticon grezza.
 */
export function IconaModalInfo({ info, dimensione = DIMENSIONE_ICONA_SEZIONE }) {
  if (!info) return null;
  if (info.iconaNode) return info.iconaNode;
  if (info.iconaProps) {
    return <IconaAzione {...info.iconaProps} dimensione={dimensione} />;
  }
  const clean = rimuoviEmoji(info.titolo || '');
  if (!clean) return null;
  const isSpell = /trucchetto|incantesimo|cantrip|spell|morsa|fuoco|dardo|gelo|cura|raggio|fiamma/i.test(info.titolo || '');
  return <IconaAzione nome={clean} isSpell={isSpell} dimensione={dimensione} />;
}
