/** W statycznym eksporcie przekierowanie robi przeglądarka, także bez JavaScriptu. */
export default function Strona() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/restauracja" />
      <main id="tresc">
        <a href="/restauracja" className="tylko-czytnik">Przejdź do Restauracji</a>
      </main>
    </>
  );
}
