const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));
const openPage = async (url: string): Promise<string> => {
  console.log(`Opening page: ${url}`);
  await delay(500);
  return "Page Opened";
};

const runCheck = async (): Promise<void> => {
  const status = await openPage("https://playwright.dev");
  console.log(status);
};

runCheck();
