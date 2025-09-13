import { Builder, WebDriver } from "selenium-webdriver";
import { Central } from "@/markets/central";
import { sleep } from "./utils/sleep";
import { urls } from "./utils/urls";
import { saveDataToFile } from "./utils/saveDataToFile";
import { Jau } from "./markets/jau";

async function main() {
  let webdriver: WebDriver | undefined = undefined;

  try {
    webdriver = await openBrowser();

    const central = new Central(webdriver, urls);
    const productsCentral = await central.execute();
    saveDataToFile(productsCentral, "central");

    const jau = new Jau(webdriver, urls);
    const productsJau = await jau.execute();
    saveDataToFile(productsJau, "jau");
  } catch (error) {
    console.log(error);
  } finally {
    await webdriver?.quit();
  }
}

async function openBrowser(): Promise<WebDriver> {
  const webdriver = await new Builder().forBrowser("chrome").build();
  await sleep(2000);
  webdriver.manage().window().maximize();
  await sleep(1000);

  return webdriver;
}

main();
