import type { Urls } from "@/utils/urls";
import { By, until, WebDriver, WebElement } from "selenium-webdriver";

interface Product {
  name: string;
  price: string;
  unit: string;
}

export class Central {
  constructor(private webdriver: WebDriver, private urls: Urls) {}

  public async execute(): Promise<Product[]> {
    const products: Product[] = [];

    for (const url of this.urls.central) {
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
      }
    }

    return products;
  }

  private async goTo(url: string): Promise<void> {
    await this.webdriver.get(url);
  }

  private async getProductName(): Promise<string> {
    const element = await this.waitForElement(
      By.css(".text-lg.font-normal.ng-star-inserted")
    );
    return element.getText();
  }

  private async getProductPrice(): Promise<string> {
    const element = await this.waitForElement(By.css('[data-cy="preco"]'));
    return element.getText();
  }

  private async getProductUnit(): Promise<string> {
    const element = await this.waitForElement(By.css('[data-cy="unidade"]'));
    return element.getText();
  }

  private async waitForElement(by: By): Promise<WebElement> {
    return this.webdriver.wait(until.elementLocated(by), 10000);
  }
}
