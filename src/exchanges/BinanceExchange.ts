import { BaseExchange } from './BaseExchange';
import { CoinData } from '../types';

/**
 * 币安交易所实现类，获取币安实时行情数据
 */
export class BinanceExchange extends BaseExchange {
  /**
   * 获取交易所名称
   * @returns 交易所名称
   */
  getName(): string {
    return 'binance';
  }

  /**
   * 从币安获取指定交易对的行情数据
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
        // 获取当前价格
        const tickerUrl = `${this.apiUrl}/api/v3/ticker/price?symbol=${symbol}`;
        const tickerData = await this.fetchApi(tickerUrl);
        
        // 获取24小时统计数据
        const statsUrl = `${this.apiUrl}/api/v3/ticker/24hr?symbol=${symbol}`;
        const statsData = await this.fetchApi(statsUrl);

        // 计算当前价格
        const currentPrice = parseFloat(tickerData.price);
        let openPrice = parseFloat(statsData.openPrice); // 默认使用24小时前的开盘价

        // 根据基准类型调整开盘价
        if (changePercentBase === '0h' || changePercentBase === '8h') {
          try {
            // 计算目标时间戳
            const targetTimestamp = this.calculateTargetTimestamp(changePercentBase);
            
            // 转换为Unix时间戳（秒）
            const targetTimeSec = Math.floor(targetTimestamp / 1000);
            
            // 获取K线数据
            const klinesUrl = `${this.apiUrl}/api/v3/klines?symbol=${symbol}&interval=1h&startTime=${targetTimeSec * 1000}&limit=1`;
            const klinesData = await this.fetchApi(klinesUrl);
            
            if (klinesData && klinesData.length > 0) {
              openPrice = parseFloat(klinesData[0][1]); // 使用K线的开盘价作为基准价格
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
          high: parseFloat(statsData.highPrice),
          low: parseFloat(statsData.lowPrice),
          volume: parseFloat(statsData.volume)
        };

        results.push(coinData);
      } catch (error) {
        console.error(`Error fetching ${symbol} from Binance:`, error);
        // 如果某个交易对获取失败，继续获取下一个
      }
    }

    return results;
  }
}
