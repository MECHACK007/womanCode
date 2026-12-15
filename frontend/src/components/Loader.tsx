import Image from "next/image";

// Écran de chargement : rendu côté serveur, zéro JavaScript React.
// - Il disparaît dès que la page est prête (événement `load`), après 2 s minimum (le temps de voir le logo), au plus tard après 4 s
//   grâce à une animation CSS de secours (si le JS est bloqué, la page reste accessible).
// - Il s'affiche à chaque chargement complet de la page (ouverture, actualisation).
// - Les navigations internes (next/link) ne le réaffichent jamais.
const script = `(function(){var d=document.documentElement;function done(){d.setAttribute("data-loaded","")}
var t=Date.now();function wait(){setTimeout(done,Math.max(300,2000-(Date.now()-t)))}
if(document.readyState==="complete"){wait()}else{addEventListener("load",wait)}})();`;

export default function Loader() {
  return (
    <>
      <div id="wc-loader" role="status" aria-live="polite" aria-label="Chargement de WomanCode">
        <div className="wc-loader-inner">
          <Image src="/img/logo.png" alt="" width={180} height={125} loading="eager" className="wc-loader-logo" />
          <div className="wc-loader-bar" aria-hidden="true"><span /></div>
          <p className="wc-loader-text">Elle change le monde</p>
        </div>
      </div>
      {/* Script statique écrit par nous, sans aucune donnée utilisateur (pas de risque XSS). */}
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
