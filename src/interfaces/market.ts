import type { WebDriver } from "selenium-webdriver";
import type { Product } from "./product";
import type { Urls } from "@/utils/urls";

export abstract class Market {
  constructor(protected webdriver: WebDriver, protected urls: Urls) {}

  protected abstract goTo(url: string): Promise<void>;
  protected abstract getProductName(): Promise<string>;
  protected abstract getProductPrice(): Promise<string>;
  protected abstract getProductUnit(): Promise<string>;

  public abstract execute(): Promise<Product[]>;
}
