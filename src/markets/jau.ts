import { sleep } from "@/utils/sleep";
import type { Urls } from "@/utils/urls";
import { By, until, WebDriver, WebElement } from "selenium-webdriver";

interface Product {
  name: string;
  price: string;
  unit: string;
}

export class Jau {
  constructor(
    private webdriver: WebDriver,
    private urls: Urls,
    public count = 0
  ) {
    this.webdriver = webdriver;
    this.urls = urls;
    this.count = 0;
  }

  public async execute(): Promise<Product[]> {
    const products: Product[] = [];

    for (const url of this.urls.jau) {
      try {
        await this.goTo(url);

        const name = await this.getProductName();
        const price = await this.getProductPrice();
        const unit = await this.getProductUnit();

        const product: Product = { name, price, unit };
        products.push(product);

        console.log(`Produto: ${name}, Preço: ${price}, Unidade: ${unit}`);
      } catch (error) {
        console.error(`Erro ao processar ${url}:`, error);
      } finally {
        this.count++;
      }
    }

    return products;
  }

  private async goTo(url: string): Promise<void> {
    await this.webdriver.get(url);

    if (this.count === 0) {
      try {
        const selectElement = await this.webdriver.wait(
          until.elementLocated(By.id("storesCities")),
          10000
        );
        await selectElement.click();

        const optionElement = await this.webdriver.findElement(
          By.css('#storesCities option[value="São Manuel"]')
        );
        await optionElement.click();

        const radioElement = await this.webdriver.wait(
          until.elementLocated(By.id("store-0")),
          10000
        );
        await sleep(2000);
        await this.webdriver.executeScript(
          "arguments[0].click();",
          radioElement
        );
        await sleep(4000);
      } finally {
      }
    }
  }

  private async getProductName(): Promise<string> {
    const element = await this.waitForElement(By.className("product-name"));
    return element.getText();
  }

  private async getProductPrice(): Promise<string> {
    const div = await this.waitForElement(
      By.className("prices-add-to-cart-actions")
    );
    const element = await div.findElement(By.className("value"));
    return element.getText();
  }

  private async getProductUnit(): Promise<string> {
    return "Não Preenchido";
  }

  private async waitForElement(by: By): Promise<WebElement> {
    return this.webdriver.wait(until.elementLocated(by), 10000);
  }
}
