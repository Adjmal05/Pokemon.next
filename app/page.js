"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recherche, setRecherche] = useState("");

  async function charger() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100&offset=0");
      if (!res.ok) throw new Error("Erreur HTTP " + res.status);

      const data = await res.json();

      const liste = data.results.map((p) => {
        const id = Number(p.url.split("/").filter(Boolean).pop());
        return {
          id,
          nom: p.name,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
        };
      });

      setPokemons(liste);
    } catch (e) {
      setError("Impossible de charger les Pokémon. Vérifie ta connexion puis réessaie.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    charger();
  }, []);

  const pokemonsFiltres = pokemons.filter((p) =>
    p.nom.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Pokémon de 1 à 100</h1>

      <input
        type="text"
        className={styles.search}
        placeholder="Rechercher un Pokémon..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {loading && <p>Chargement...</p>}

      {error && (
        <p>
          {error} <button onClick={charger}>Réessayer</button>
        </p>
      )}

      {!loading && !error && pokemonsFiltres.length === 0 && <p>Aucun Pokémon trouvé.</p>}

      <ul className={styles.grid}>
        {pokemonsFiltres.map((p) => (
          <li key={p.id} className={styles.card}>
            <span className={styles.id}>#{p.id}</span>
            <img src={p.image} alt={p.nom} width={120} height={120} loading="lazy" />
            <h2 className={styles.name}>{p.nom}</h2>
          </li>
        ))}
      </ul>
    </main>
  );
}