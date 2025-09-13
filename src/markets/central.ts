import { Market } from "@/interfaces/market";
import type { Product } from "@/interfaces/product";
import { By, until, WebElement } from "selenium-webdriver";

export class Central extends Market {
  private count = 0;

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
      } finally {
        this.count++;
      }
    }

    return products;
  }

  protected async goTo(url: string): Promise<void> {
    await this.webdriver.get(url);
  }

  protected async getProductName(): Promise<string> {
    const element = await this.waitForElement(
      By.css(".text-lg.font-normal.ng-star-inserted")
    );
    return element.getText();
  }

  protected async getProductPrice(): Promise<string> {
    const element = await this.waitForElement(By.css('[data-cy="preco"]'));
    return element.getText();
  }

  protected async getProductUnit(): Promise<string> {
    const element = await this.waitForElement(By.css('[data-cy="unidade"]'));
    return element.getText();
  }

  private async waitForElement(by: By): Promise<WebElement> {
    return this.webdriver.wait(until.elementLocated(by), 10000);
  }
}
