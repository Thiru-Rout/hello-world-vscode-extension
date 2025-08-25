// // The module 'vscode' contains the VS Code extensibility API
// // Import the module and reference it with the alias vscode in your code below
// const vscode = require('vscode');

// // This method is called when your extension is activated
// // Your extension is activated the very first time the command is executed

// /**
//  * @param {vscode.ExtensionContext} context
//  */
// function activate(context) {

// 	// Use the console to output diagnostic information (console.log) and errors (console.error)
// 	// This line of code will only be executed once when your extension is activated
// 	console.log('Congratulations, your extension "hello-world" is now active!');

// 	// The command has been defined in the package.json file
// 	// Now provide the implementation of the command with  registerCommand
// 	// The commandId parameter must match the command field in package.json
// 	const disposable = vscode.commands.registerCommand('hello-world.helloWorld', function () {
// 		// The code you place here will be executed every time your command is executed

// 		// Display a message box to the user
// 		vscode.window.showInformationMessage('Hello World from Hello World!');
// 	});

// 	context.subscriptions.push(disposable);
// }

// // This method is called when your extension is deactivated
// function deactivate() {}

// module.exports = {
// 	activate,
// 	deactivate
// }

const vscode = require("vscode");

function activate(context) {
	console.log("Dynamic Function Banner Extension Activated!");

	// Register CodeLens provider for JavaScript
	vscode.languages.registerCodeLensProvider("javascript", new FunctionBannerProvider());

	// Command to run when banner is clicked
	let disposable = vscode.commands.registerCommand("dynamicBanner.sayHello", (functionName) => {
		vscode.window.showInformationMessage(`Hello from banner above "${functionName}"! 🚀`);
	});

	context.subscriptions.push(disposable);
}

class FunctionBannerProvider {
	provideCodeLenses(document, token) {
		const lenses = [];

		for (let line = 0; line < document.lineCount; line++) {
			const text = document.lineAt(line).text;

			// Match normal functions → function myFunc() { ... }
			let match = text.match(/function\s+([a-zA-Z0-9_]+)/);
			if (match) {
				const functionName = match[1];
				const position = new vscode.Position(line, 0);
				const range = new vscode.Range(position, position);

				lenses.push(
					new vscode.CodeLens(range, {
						title: `✨ Function: ${functionName}`,
						command: "dynamicBanner.sayHello",
						arguments: [functionName],
						tooltip: `Click to greet ${functionName}`
					})
				);
			}

			// Match arrow functions → const myFunc = () => { ... }
			match = text.match(/const\s+([a-zA-Z0-9_]+)\s*=\s*\(?.*\)?\s*=>/);
			if (match) {
				const functionName = match[1];
				const position = new vscode.Position(line, 0);
				const range = new vscode.Range(position, position);

				lenses.push(
					new vscode.CodeLens(range, {
						title: `⚡ Arrow Function: ${functionName}`,
						command: "dynamicBanner.sayHello",
						arguments: [functionName],
						tooltip: `Click to greet ${functionName}`
					})
				);
			}
		}

		return lenses;
	}
}

function deactivate() { }

module.exports = { activate, deactivate };


