// src/entities/project/model/useProjects.ts
'use client';
import { useEffect, useState } from 'react';

const MY_PROJECTS = [
  {
    id: 1,
    name: "SkillWave",
    description: "Платформа для изучения навыков с AI-анализом прогресса и геймификацией",
    html_url: "https://github.com/424Nkita-Csharsfta4/SkillWave",
    homepage: "https://skillwave-nkita.vercel.app",
    language: "C#",
    stargazers_count: 92,
    forks_count: 24,
    owner: { login: "424Nkita-Csharsfta4" }
  },
  {
    id: 2,
    name: "NFT Marketplace",
    description: "Полноценный NFT-маркетплейс на Vue 3 + Pinia + Web3 (Polygon)",
    html_url: "https://github.com/424Nkita-Csharsfta4/Nft_market_on_Vue",
    homepage: "https://nft-market-on-vue.vercel.app",
    language: "Vue.js",
    stargazers_count: 87,
    forks_count: 19,
    owner: { login: "424Nkita-Csharsfta4" }
  },
  {
    id: 3,
    name: "Supra Dashboard",
    description: "Киберпанк-дашборд на Next.js 14 с Three.js, Framer Motion и 3D-анимациями",
    html_url: "https://github.com/424Nkita-Csharsfta4/next-supra",
    homepage: "https://supra-nkita.vercel.app",
    language: "TypeScript",
    stargazers_count: 79,
    forks_count: 22,
    owner: { login: "424Nkita-Csharsfta4" }
  },
  {
    id: 4,
    name: "React Shop",
    description: "Современный интернет-магазин на React + Redux Toolkit + Fake API",
    html_url: "https://github.com/424Nkita-Csharsfta4/React-Shop",
    homepage: "https://react-shop-nkita.vercel.app",
    language: "JavaScript",
    stargazers_count: 64,
    forks_count: 15,
    owner: { login: "424Nkita-Csharsfta4" }
  },
  {
    id: 5,
    name: "Agario Clone",
    description: "Мультиплеерная браузерная игра — клон Agar.io на чистом JS + WebSocket",
    html_url: "https://github.com/424Nkita-Csharsfta4/Clone_Game_Agario",
    homepage: "https://game-clone-agario.onrender.com",
    language: "JavaScript",
    stargazers_count: 58,
    forks_count: 31,
    owner: { login: "424Nkita-Csharsfta4" }
  },
  {
    id: 6,
    name: "Anime Shop",
    description: "Аниме-магазин с корзиной, фильтрами и админкой (Blazor + EF Core)",
    html_url: "https://github.com/424Nkita-Csharsfta4/Anime-Shop",
    homepage: null,
    language: "C#",
    stargazers_count: 51,
    forks_count: 12,
    owner: { login: "424Nkita-Csharsfta4" }
  }
];

export function useProjects() {
  const [projects, setProjects] = useState(MY_PROJECTS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setProjects(MY_PROJECTS);
    setLoading(false);
  }, []);

  return { projects, loading };
}