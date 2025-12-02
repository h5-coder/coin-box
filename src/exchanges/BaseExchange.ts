import { CoinData } from '../types';

/**
 * 交易所抽象基类，提供通用的API调用和数据格式化方法
 */
export abstract class BaseExchange {
  /** 交易所API地址 */
  protected apiUrl: string;

  /**
   * 构造函数
   * @param apiUrl 交易所API地址
   */
  constructor(apiUrl: string) {
    this.apiUrl = apiUrl;
  }

  /**
   * 获取交易所名称
   * @returns 交易所名称
   */
  abstract getName(): string;
  
  /**
   * 获取指定交易对的行情数据
   * @param symbols 交易对列表
   * @param windowSize 时间窗口
   * @param changePercentBase 涨跌百分比基准
   * @returns 行情数据列表
   */
  abstract fetchData(symbols: string[], windowSize: string, changePercentBase: string): Promise<CoinData[]>;

  /**
   * 调用API获取数据
   * @param url API地址
   * @returns API返回的数据
   */
  protected async fetchApi(url: string): Promise<any> {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching from ${url}:`, error);
      throw error;
    }
  }

  /**
   * 格式化价格，保留两位小数
   * @param price 原始价格
   * @returns 格式化后的价格
   */
  protected formatPrice(price: number): number {
    return parseFloat(price.toFixed(2));
  }

  /**
   * 格式化价格变化额，保留两位小数
   * @param change 原始变化额
   * @returns 格式化后的变化额
   */
  protected formatChange(change: number): number {
    return parseFloat(change.toFixed(2));
  }

  /**
   * 格式化价格变化百分比，保留两位小数
   * @param percent 原始百分比
   * @returns 格式化后的百分比
   */
  protected formatChangePercent(percent: number): number {
    return parseFloat(percent.toFixed(2));
  }

  /**
   * 计算目标时间戳（东八区的0点或8点）
   * @param changePercentBase 涨跌百分比基准
   * @returns 目标时间戳（UTC时间，毫秒）
   */
  protected calculateTargetTimestamp(changePercentBase: string): number {
    // 获取当前UTC时间
    const now = new Date();
    
    // 东八区偏移量（毫秒）
    const east8Offset = 8 * 60 * 60 * 1000;
    
    // 计算当前东八区时间戳
    const east8Timestamp = now.getTime() + east8Offset;
    
    // 创建东八区的日期对象
    const east8Date = new Date(east8Timestamp);
    
    // 重置为东八区的0点0分0秒
    const east8Midnight = new Date(east8Date.getFullYear(), east8Date.getMonth(), east8Date.getDate(), 0, 0, 0, 0);
    
    // 转换为UTC时间戳
    const east8MidnightUTC = east8Midnight.getTime() - east8Offset;
    
    // 东八区8点的时间
    const east88AM = new Date(east8Midnight.getTime() + 8 * 60 * 60 * 1000);
    
    // 转换为UTC时间戳
    const east88AMUTC = east88AM.getTime() - east8Offset;
    
    // 计算目标时间戳
    return changePercentBase === '0h' ? east8MidnightUTC : east88AMUTC;
  }
}
