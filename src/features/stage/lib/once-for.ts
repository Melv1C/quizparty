/** Makes one thing for each list of arguments, and gives the same one again: what it makes is costly, and shared. */
export const onceFor = <Args extends unknown[], Thing>(make: (...args: Args) => Thing) => {
  const known = new Map<string, Thing>();

  return (...args: Args) => {
    const key = JSON.stringify(args);
    const thing = known.get(key) ?? make(...args);

    known.set(key, thing);

    return thing;
  };
};
