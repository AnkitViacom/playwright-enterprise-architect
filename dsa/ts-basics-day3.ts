// interface creation/object shape. creation of a blueprint for an object. It is a way to define the structure of an object in
// TypeScript. It allows you to specify the properties and their types that an object should have.
// Interfaces can also be used to define contracts for classes, ensuring that they implement certain methods and properties.
interface TestConfig {
  browser: string;
  baseUrl: string;
  retries?: number;
}

//creating a typed object using the above interface. The object must adhere to the structure defined by the interface.
const localConfig: TestConfig = {
  browser: "chromium",
  baseUrl: "http://playwright.dev",
};

//passing the above created object to a function that accepts an object of type TestConfig. The function can then access the properties of the
//  object and perform operations based on them.

function printConfig(config: TestConfig): void {
  const retries = config.retries ?? 1;
  console.log(
    "Browser:",
    config.browser,
    "Base URL:",
    config.baseUrl,
    "Retries:",
    retries,
  );
}

printConfig(localConfig);
