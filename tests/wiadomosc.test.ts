import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Wiadomosc } from "@/komponenty/Wiadomosc";

const wiadomosc = (zdjecie?: string) =>
  renderToStaticMarkup(
    createElement(Wiadomosc, { autor: { id: "x", imie: "Emka", zakresy: [], aktywna: true, zdjecie }, tresc: "Do jutra" }),
  );

it("bez zdjęcia awatar pokazuje inicjał, pomijany przez czytnik", () => {
  expect(wiadomosc()).toMatch(/<span[^>]*aria-hidden="true"[^>]*>E<\/span>/);
  expect(wiadomosc()).not.toContain("<img");
});

it("ze zdjęciem nie ma inicjału, a imię pada raz", () => {
  const html = wiadomosc("emka");
  expect(html).toMatch(/<img[^>]*alt=""/);
  expect(html.match(/Emka/g)).toHaveLength(1);
});
