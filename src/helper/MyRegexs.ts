
export const myRegexs = {
 fiyat: /[^0-9.]|(?<=\.\d{2})\d+|(?<=^\d{6})\d|(?<=\..)\./g,
barkod: /[^0-9]|(?<=^\d{6})\d/g,


  /**
   * g:buyuk kucuk harfe duyarlı varsa getiriyor
   * i bunun tersi 
   * /w:alfabe ve sayı ozel karakterle degil 
   * /d :sadece sayı
   * /s space karakteri
   * ^ baslangıc 
   * $ bitisi 
  \D: digit olmayan karakterler
  
  */


  startwithZore: /^0/g,// sıfılr baslaamsını engeller ama sonuna karakter de alır 
  onlyDigits: /\D/g, //calişiyor 

  notStartWithZero: /^([1-9]\d*|0)([.,]\d{0,2})?$/gm, //sifir baslamaz 0.45 haric sadece sayı

};
