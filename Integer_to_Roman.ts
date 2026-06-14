function intToRoman(num: number): string {
  if (num < 1 || num > 3999) {
    return "";
  }

  const romanLetters: { [key: number]: string } = {
    1: "I",
    5: "V",
    10: "X",
    50: "L",
    100: "C",
    500: "D",
    1000: "M",
  };

  const numberLength = String(num).length;

  let power = Math.pow(10, numberLength - 1);
  let result: string[] = [];

  for (let i = 0; i < numberLength; i++) {
    let curruntNumber = Math.floor(num / power);

    if (curruntNumber === 4) {
      result.push(romanLetters[power]);
      result.push(romanLetters[power * 5]);
    } else if (curruntNumber === 9) {
      result.push(romanLetters[power]);
      result.push(romanLetters[power * 10]);
    } else {
      let value = curruntNumber * power;

      const keys = Object.keys(romanLetters)
        .map(Number)
        .sort((a, b) => b - a);

      while (value > 0) {
        for (const key of keys) {
          if (value >= key) {
            result.push(romanLetters[key]);
            value -= key;
            break;
          }
        }
      }
    }

    num %= power;
    power /= 10;
  }

  return result.join("");
}
