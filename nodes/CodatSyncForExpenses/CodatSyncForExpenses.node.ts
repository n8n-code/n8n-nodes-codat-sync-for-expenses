import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { expensesDescription } from './resources/expenses';

export class CodatSyncForExpenses implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Codat Sync For Expenses',
                name: 'N8nDevCodatSyncForExpenses',
                icon: { light: 'file:./codat-sync-for-expenses.svg', dark: 'file:./codat-sync-for-expenses.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'API for Sync for Expenses.',
                defaults: { name: 'Codat Sync For Expenses' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevCodatSyncForExpensesApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Expenses",
					"value": "Expenses",
					"description": "Create expense datasets and upload receipts."
				}
			],
			"default": ""
		},
		...expensesDescription
                ],
        };
}
