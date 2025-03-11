namespace Playground {
  export function typescriptFunction(args: any): void {
    const string: string = "multiline\nstring";
    const regexp: RegExp = /regexp/;
    const number: number = 100.000;
    const booleans: boolean[] = [false, true];

    // this is comment
    if (true) {
      const result = [
        [Array],
        { map: Array.prototype.map },
        new Set()
      ];
    }
  }

  // current line highlight 

  // find highlights:
  let someVar;
  const anotherVar = null; // equivalent to defonce
}
