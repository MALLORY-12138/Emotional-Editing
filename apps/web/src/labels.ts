const names: Record<string, string> = {
  normal: "Normal",
  screen: "Screen",
  multiply: "Multiply",
  difference: "Difference",
};

export const uiName = (name: string) => names[name] ?? name;
