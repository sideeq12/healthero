declare interface NodeRequire {
  context: (
    path: string,
    recursive?: boolean,
    regExp?: RegExp
  ) => {
    keys: () => string[];
    (id: string): unknown;
    resolve: (id: string) => string;
    id: string;
  };
}
