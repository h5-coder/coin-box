import { BaseExchange } from './BaseExchange';
import { CoinData } from '../types';

/**
 * OKX交易所实现类，获取OKX实时行情数据
 */
export class OKXExchange extends BaseExchange {
  /**
   * 获取交易所名称
   * @returns 交易所名称
   */
  getName(): string {
    return 'okx';
  }

  /**
   * 从OKX获取指定交易对的行情数据
   * @param symbols 交易对列表
   * @param windowSize 时间窗口
   * @param changePercentBase 涨跌百分比基准
   * @returns 行情数据列表
   */
  async fetchData(symbols: string[], windowSize: string, changePercentBase: string): Promise<CoinData[]> {
    const results: CoinData[] = [];

    // 遍历所有交易对，获取每个交易对的行情数据
    for (const symbol of symbols) {
      try {
        // OKX API使用连字符分隔，如 BTC-USDT
        const okxSymbol = symbol.replace(/USDT$/, '-USDT');
        
        // 获取当前价格和24小时统计数据
        const tickerUrl = `${this.apiUrl}/api/v5/market/ticker?instId=${okxSymbol}`;
        const tickerData = await this.fetchApi(tickerUrl);

        if (tickerData && tickerData.data && tickerData.data.length > 0) {
          const ticker = tickerData.data[0];
          
          // 计算当前价格
          const currentPrice = parseFloat(ticker.last);
          let openPrice = parseFloat(ticker.open24h); // 默认使用24小时前的开盘价

          // 根据基准类型调整开盘价
          if (changePercentBase === '0h' || changePercentBase === '8h') {
            try {
              // 计算目标时间戳
              const targetTimestamp = this.calculateTargetTimestamp(changePercentBase);
              
              // 转换为Unix时间戳（毫秒）
              const targetTimeMs = Math.floor(targetTimestamp);
              
              // 获取K线数据
              const klinesUrl = `${this.apiUrl}/api/v5/market/candles?instId=${okxSymbol}&bar=1H&after=${targetTimeMs}&limit=1`;
              const klinesData = await this.fetchApi(klinesUrl);
              
              if (klinesData && klinesData.data && klinesData.data.length > 0) {
                openPrice = parseFloat(klinesData.data[0][1]); // 使用K线的开盘价作为基准价格
              }
            } catch (error) {
              console.error(`Error fetching klines data for ${symbol}:`, error);
              // 如果获取K线数据失败，继续使用24小时统计数据中的开盘价
            }
          }

          // 计算价格变化和变化百分比
          const change = currentPrice - openPrice;
          const changePercent = (change / openPrice) * 100;

          // 构造行情数据对象
          const coinData: CoinData = {
            symbol: symbol,
            price: this.formatPrice(currentPrice),
            change: this.formatChange(change),
            changePercent: this.formatChangePercent(changePercent),
            high: parseFloat(ticker.high24h),
            low: parseFloat(ticker.low24h),
            volume: parseFloat(ticker.vol24h)
          };

          results.push(coinData);
        }
      } catch (error) {
        console.error(`Error fetching ${symbol} from OKX:`, error);
        // 如果某个交易对获取失败，继续获取下一个
      }
    }

    return results;
  }
}