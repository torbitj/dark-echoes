import { useState } from "react";
import { episodeList } from "./data";

export default function App() {
  const [selectedEpisode, setSelectedEpisode] = useState({});

  const EpisodeList = () => {
    return (
      <section id="list">
        <h2>Episodes</h2>
        <ul>
          {episodeList.map((episode) => {
            return (
              <li
                key={episode.id}
                onClick={() => {
                  setSelectedEpisode(episode);
                }}
              >
                {episode.title}
              </li>
            );
          })}
        </ul>
      </section>
    );
  };

  const EpisodeDetails = () => {
    if (!selectedEpisode.title) {
      return (
        <section id="details">
          <h2>Please Select an Episode</h2>
        </section>
      )
    }
    return (
      <section id="details">
        <h2>Episode {selectedEpisode.id}</h2>
        <h3>{selectedEpisode.title}</h3>
        <p>{selectedEpisode.description}</p>
        <button>Watch Now</button>
      </section>
    );
  };
  return (
    <main>
      <h1>Dark Echoes</h1>
      <EpisodeList />
      <EpisodeDetails />
    </main>
  );
}
