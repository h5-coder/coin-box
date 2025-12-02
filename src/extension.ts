// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import { StatusBarService } from './services/StatusBarService';
import { ConfigService } from './services/ConfigService';
import { DataService } from './services/DataService';

/** 状态栏服务实例 */
let statusBarService: StatusBarService;
/** 配置服务实例 */
let configService: ConfigService;
/** 数据服务实例 */
let dataService: DataService;

/**
 * 扩展激活时调用的方法
 * 当首次执行命令或VSCode启动时触发
 * @param context VSCode扩展上下文
 */
export function activate(context: vscode.ExtensionContext) {
	// 使用控制台输出诊断信息（console.log）和错误（console.error）
	// 此代码行仅在扩展激活时执行一次
	console.log('Congratulations, your extension "coin-box" is now active!');

	// 初始化状态栏服务
	statusBarService = new StatusBarService(context);
	
	// 创建配置服务，带有配置变化回调
	configService = new ConfigService((newConfig) => {
		// 当配置变化时，更新状态栏启用状态和数据服务配置
		statusBarService.setEnabled(newConfig.enabled);
		dataService.updateConfig(newConfig);
	});

	// 获取初始配置并初始化数据服务
	const initialConfig = configService.getConfig();
	dataService = new DataService(statusBarService, initialConfig);

	// 启动数据服务，开始定期获取行情数据
	dataService.start();

	// 注册命令
	const toggleCommand = vscode.commands.registerCommand('coin-box.toggleStatusBar', () => {
		// 切换状态栏显示状态
		const enabled = statusBarService.toggleEnabled();
		vscode.window.showInformationMessage(`Coin Box status bar ${enabled ? 'enabled' : 'disabled'}`);
	});

	const switchExchangeCommand = vscode.commands.registerCommand('coin-box.switchExchange', async () => {
		// 切换交易所命令
		const exchanges = ['binance', 'okx', 'huobi'];
		const currentExchange = configService.getConfig().exchange;
		
		// 显示快速选择面板，让用户选择交易所
		const selected = await vscode.window.showQuickPick(exchanges, {
			placeHolder: `Current exchange: ${currentExchange}`,
			title: 'Select Exchange'
		});
		
		// 如果用户选择了交易所，更新配置
		if (selected) {
			configService.updateExchange(selected);
			vscode.window.showInformationMessage(`Switched to ${selected} exchange`);
		}
	});

	// 将命令注册到上下文，以便在扩展停用时有被正确清理
	context.subscriptions.push(toggleCommand);
	context.subscriptions.push(switchExchangeCommand);
}

/**
 * 扩展停用时调用的方法
 * 清理资源，如停止定时器、释放资源等
 */
export function deactivate() {
	// 停止数据服务，清理定时器
	if (dataService) {
		dataService.stop();
	}
}
