import { Ekran } from "@/komponenty/Ekran";
import { Sekcja } from "@/komponenty/Karta";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { t } from "@/typografia";
import s from "./Prywatnosc.module.css";

export const Prywatnosc = () => (
  <Ekran tytul="Polityka prywatności" nadtytul="Wersja pokazowa" wstecz="/" przypis="niczego nie wysyłamy">
    <p className={s.tekst}>{t("Ta strona nie zbiera Twoich danych. Nie ma prawdziwych kont, formularzy, statystyk ani reklam i nie używa plików cookie.")}</p>

    <Sekcja tytul="Co zapisuje przeglądarka">
      <p className={s.tekst}>{t("Zapis zostaje na Twoim urządzeniu i nigdzie go nie wysyłamy:")}</p>
      <ul className={s.lista}>
        <li>{t("ulubione dania, produkty, rośliny i DJ-e,")}</li>
        <li>{t("kiedy chcesz dostać mail o ulubionym daniu,")}</li>
        <li>{t("jasny albo ciemny wygląd, jeśli go wybierzesz,")}</li>
        <li>{t("to, że jesteś na koncie pokazowym.")}</li>
      </ul>
      <p className={s.tekst}>{t("Do zamknięcia karty przeglądarka pamięta też, na którym ekranie jesteś, żeby działał powrót.")}</p>
      <p className={s.tekst}>
        {t("Zapisane dane wyczyścisz w")} <Odnosnik href="/ustawienia" className={s.odnosnik}>Ustawieniach</Odnosnik>.
      </p>
    </Sekcja>

    <Sekcja tytul="Co wychodzi poza urządzenie">
      <p className={s.tekst}>{t("Stronę udostępnia serwer firmy Vercel. Jak każdy serwer widzi adres IP i typ przeglądarki, gdy ją otwierasz.")}</p>
      <p className={s.tekst}>{t("Przycisk „Mapa” otwiera Mapy Google, a „Zadzwoń” telefon. Dalej obowiązują zasady tych usług.")}</p>
    </Sekcja>

    <Sekcja tytul="Pełna wersja">
      <p className={s.tekst}>{t("Prawdziwe konta i maile będą wymagały osobnej polityki. Ten tekst opisuje tylko pokaz.")}</p>
    </Sekcja>
  </Ekran>
);
