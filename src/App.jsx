import { episodeList } from "./data";

const EpisodeList = () => {
  return (
    <section>
      <h2>Episodes</h2>
      <ul>
        {episodeList.map((episode) => {
          console.log(episode);
          return (
            <li key={episode.id}>{episode.title}</li>
          )
        })}
      </ul>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <h1>Dark Echoes</h1>
      <EpisodeList />
      {/* <EpisodeDetails /> */}
    </main>
  );
}
