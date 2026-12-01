
function CharacterDisplay({ personagem }) {
  if (!personagem) {
    return null;
  }

  return (
    <section className="character-display">
      <div className="character-image-container">
        <img
          src={personagem.imageUrl}
          alt={`Personagem ${personagem.name}`}
          className="character-image"
        />
      </div>

      <h2>{personagem.name}</h2>
    </section>
  );
}

export default CharacterDisplay;
