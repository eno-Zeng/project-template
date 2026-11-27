type Methods = "GET" | "POST" | "PUT" | "DELETE";

export type MockItemKey = `${Methods} ${string}`;

export type MockItem = Record<
  MockItemKey,
  any | ((body: Record<string, any>) => any | Promise<any>)
>;
