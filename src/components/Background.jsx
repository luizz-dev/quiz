// Fundo decorativo: dois focos de luz bem lentos e uma grade de pontos.
export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg__orb bg__orb--a" />
      <div className="bg__orb bg__orb--b" />
      <div className="bg__grid" />
    </div>
  );
}
