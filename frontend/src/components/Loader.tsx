import Image from "next/image";

// Écran de chargement : rendu côté serveur, zéro JavaScript React.
// - Il disparaît dès que la page est prête (événement `load`), au plus tard après 2,5 s
//   grâce à une animation CSS de secours (si le JS est bloqué, la page reste accessible).
// - Il n'est montré qu'une fois par session : les visites suivantes sont instantanées.
// - Les navigations internes (next/link) ne le réaffichent jamais.
const script = `(function(){var d=document.documentElement;function done(){d.setAttribute("data-loaded","")}
try{if(sessionStorage.getItem("wc-loaded")){done();return}sessionStorage.setItem("wc-loaded","1")}catch(e){}
if(document.readyState==="complete"){setTimeout(done,300)}else{addEventListener("load",function(){setTimeout(done,300)})}})();`;

export default function Loader() {
  return (
    <>
      <div id="wc-loader" role="status" aria-live="polite" aria-label="Chargement de WomanCode">
        <div className="wc-loader-inner">
          <Image src="/img/logo.png" alt="" width={180} height={125} priority className="wc-loader-logo" />
          <div className="wc-loader-bar" aria-hidden="true"><span /></div>
          <p className="wc-loader-text">Elle change le monde</p>
        </div>
      </div>
      {/* Script statique écrit par nous, sans aucune donnée utilisateur (pas de risque XSS). */}
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
