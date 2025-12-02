import { Exchange } from '../types';
import { BinanceExchange } from './BinanceExchange';
import { OKXExchange } from './OKXExchange';

/**
 * 交易所工厂类，用于创建和管理不同交易所实例
 */
export class ExchangeFactory {
  /** 交易所实例缓存 */
  private static instances: Map<string, Exchange> = new Map();

  /**
   * 创建或获取交易所实例
   * @param exchangeName 交易所名称
   * @param config 插件配置
   * @returns 交易所实例
   */
  static createExchange(exchangeName: string, config: any): Exchange {
    // 如果实例已存在，直接返回
    if (this.instances.has(exchangeName)) {
      return this.instances.get(exchangeName)!;
    }

    let exchange: Exchange;

    // 根据交易所名称创建对应的交易所实例
    switch (exchangeName) {
      case 'binance':
        const binanceApiUrl = config['coin-box.binance.apiUrl'] || 'https://data-api.binance.vision';
        exchange = new BinanceExchange(binanceApiUrl);
        break;
      
      case 'okx':
        const okxApiUrl = config['coin-box.okx.apiUrl'] || 'https://www.okx.com';
        exchange = new OKXExchange(okxApiUrl);
        break;
      
      // 其他交易所实现，待添加
      case 'huobi':
      default:
        // 如果交易所未实现，默认使用币安
        const defaultApiUrl = config['coin-box.binance.apiUrl'] || 'https://data-api.binance.vision';
        exchange = new BinanceExchange(defaultApiUrl);
        break;
    }

    // 缓存实例
    this.instances.set(exchangeName, exchange);
    return exchange;
  }

  /**
   * 清除所有交易所实例缓存
   */
  static clearInstances(): void {
    this.instances.clear();
  }
}
