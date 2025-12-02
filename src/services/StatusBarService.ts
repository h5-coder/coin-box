import * as vscode from 'vscode';
import { CoinData } from '../types';

/**
 * 状态栏服务类，用于管理和更新VSCode状态栏显示
 */
export class StatusBarService {
    /** 状态栏项映射，键为交易对符号 */
    private statusBarItems: Map<string, vscode.StatusBarItem> = new Map();
    /** VSCode扩展上下文 */
    private context: vscode.ExtensionContext;
    /** 是否启用状态栏显示 */
    private enabled: boolean = true;
    /** 插件配置 */
    private config: any;

    /**
     * 构造函数
     * @param context VSCode扩展上下文
     */
    constructor(context: vscode.ExtensionContext) {
        this.context = context;
    }

    /**
     * 更新配置
     * @param config 插件配置
     */
    public updateConfig(config: any): void {
        this.config = config;
    }

    /**
     * 更新所有状态栏项
     * @param data 行情数据列表
     */
    public updateStatusBars(data: CoinData[]): void {
        if (!this.enabled) {
            return;
        }

        // 更新每个交易对的状态栏项
        data.forEach((coinData) => {
            this.updateStatusBarItem(coinData, this.config.showChangePercent);
        });

        // 移除不在列表中的交易对的状态栏项
        const currentSymbols = new Set(data.map((d) => d.symbol));
        for (const symbol of this.statusBarItems.keys()) {
            if (!currentSymbols.has(symbol)) {
                this.removeStatusBarItem(symbol);
            }
        }
    }

    /**
     * 更新单个状态栏项
     * @param data 单个交易对的行情数据
     */
    private updateStatusBarItem(
        data: CoinData,
        showChangePercent: boolean,
    ): void {
        let statusBarItem = this.statusBarItems.get(data.symbol);

        // 如果状态栏项不存在，创建新的
        if (!statusBarItem) {
            statusBarItem = vscode.window.createStatusBarItem(
                vscode.StatusBarAlignment.Left,
                100,
            );
            this.statusBarItems.set(data.symbol, statusBarItem);
            this.context.subscriptions.push(statusBarItem);
        }

        // 确定涨跌符号和颜色
        const isPositive = data.change >= 0;
        const changeSymbol = isPositive ? '▲' : '▼';
        
        // 根据配置决定是否使用自定义颜色
        let color: vscode.ThemeColor | string = new vscode.ThemeColor('statusBar.foreground'); // 默认颜色
        if (this.config.showChangeColor) {
            // 使用配置的颜色值
            color = isPositive ? this.config.positiveChangeColor : this.config.negativeChangeColor;
        }

        // 状态栏文本只显示交易对、价格和涨跌符号，不显示具体变化值
        let text = `${data.symbol}: ${data.price.toLocaleString()} ${changeSymbol}`;
        if (showChangePercent) {
            text += ` (${data.changePercent.toFixed(2)}%)`;
        }

        // 将具体变化值添加到tooltip中
        const changeValue = data.change.toFixed(2);
        const changeValueAbs = Math.abs(data.change).toFixed(2);
        
        // 设置状态栏文本和提示
        statusBarItem.text = text;
        statusBarItem.tooltip = `Price: $${data.price.toLocaleString()}\nChange: ${isPositive ? '+' : '-'}${changeValueAbs} (${data.changePercent.toFixed(2)}%)\nHigh: $${data.high.toLocaleString()}\nLow: $${data.low.toLocaleString()}\nVolume: ${data.volume.toLocaleString()}`;
        statusBarItem.color = color;
        statusBarItem.show();
    }

    /**
     * 移除状态栏项
     * @param symbol 交易对符号
     */
    private removeStatusBarItem(symbol: string): void {
        const statusBarItem = this.statusBarItems.get(symbol);
        if (statusBarItem) {
            statusBarItem.hide();
            statusBarItem.dispose();
            this.statusBarItems.delete(symbol);
        }
    }

    /**
     * 切换状态栏启用状态
     * @returns 当前启用状态
     */
    public toggleEnabled(): boolean {
        this.enabled = !this.enabled;

        if (this.enabled) {
            // 显示所有状态栏项
            for (const statusBarItem of this.statusBarItems.values()) {
                statusBarItem.show();
            }
        } else {
            // 隐藏所有状态栏项
            for (const statusBarItem of this.statusBarItems.values()) {
                statusBarItem.hide();
            }
        }

        return this.enabled;
    }

    /**
     * 设置状态栏启用状态
     * @param enabled 是否启用
     */
    public setEnabled(enabled: boolean): void {
        this.enabled = enabled;

        if (this.enabled) {
            for (const statusBarItem of this.statusBarItems.values()) {
                statusBarItem.show();
            }
        } else {
            for (const statusBarItem of this.statusBarItems.values()) {
                statusBarItem.hide();
            }
        }
    }

    /**
     * 清除所有状态栏项
     */
    public clearAll(): void {
        for (const statusBarItem of this.statusBarItems.values()) {
            statusBarItem.hide();
            statusBarItem.dispose();
        }
        this.statusBarItems.clear();
    }

    /**
     * 获取当前启用状态
     * @returns 是否启用
     */
    public getEnabled(): boolean {
        return this.enabled;
    }
}
