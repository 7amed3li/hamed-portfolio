// Single canonical CV, published in two language editions of the same document.
// Turkish visitors get the Turkish edition; every other locale gets the English one.
export function cvPathForLang(lang: string): string {
  return lang === "tr"
    ? "/Hamed_Mohamed_CV_TR.pdf"
    : "/Hamed_Mohamed_CV_EN.pdf";
}
