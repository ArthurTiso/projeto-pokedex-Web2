import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

// Para exibir um mapa, coloque a imagem em public/images/maps/ com o nome abaixo.
// guestImage aparece só no modo convidado.
const maps = {
  Kanto: {
    image: "/images/maps/kanto.png",
    guestImage: "/images/maps/kanto-convidado.png",
    areas: {
      "Viridian Forest": ["Caterpie", "Weedle", "Pikachu"],
      "Mt. Moon": ["Zubat", "Geodude", "Clefairy"],
    },
  },
  Johto: {
    image: "/images/maps/johto.png",
    areas: {
      "Ilex Forest": ["Oddish", "Pineco", "Celebi"],
    },
  },
};

function MapImage({ src, name }) {
  const [missing, setMissing] = useState(false);
  if (missing) return <div className="map-placeholder">Mapa de {name} ainda não disponível</div>;
  return <img className="map" src={src} alt={`Mapa de ${name}`} onError={() => setMissing(true)} />;
}

export default function Maps() {
  const { user } = useAuth();
  const [selectedGen, setSelectedGen] = useState("Kanto");
  const [selectedArea, setSelectedArea] = useState("");
  const gen = maps[selectedGen];
  const image = (user.guest && gen.guestImage) || gen.image;

  return (
    <>
      <h1>Mapas das Gerações</h1>
      <div className="card form">
        <label>
          Escolha a geração
          <select
            value={selectedGen}
            onChange={(e) => {
              setSelectedGen(e.target.value);
              setSelectedArea("");
            }}
          >
            {Object.keys(maps).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>

        <MapImage key={selectedGen} src={image} name={selectedGen} />

        <h3>Áreas</h3>
        <div className="actions">
          {Object.keys(gen.areas).map((area) => (
            <button
              key={area}
              className={area === selectedArea ? "primary" : ""}
              onClick={() => setSelectedArea(area)}
            >
              {area}
            </button>
          ))}
        </div>

        {selectedArea && (
          <>
            <h3>Pokémons encontrados em {selectedArea}</h3>
            <ul className="list">
              {gen.areas[selectedArea].map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </>
  );
}
