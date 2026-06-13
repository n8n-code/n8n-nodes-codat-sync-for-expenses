import type { INodeProperties } from 'n8n-workflow';

export const expensesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Expenses"
					]
				}
			},
			"options": [
				{
					"name": "Create Expense Dataset",
					"value": "Create Expense Dataset",
					"action": "Create expense-transactions",
					"description": "Create an expense transaction",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/sync/expenses/data/expense-transactions"
						}
					}
				},
				{
					"name": "Upload Attachment",
					"value": "Upload Attachment",
					"action": "Upload attachment",
					"description": "Creates an attachment in the accounting software against the given transactionId",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/sync/expenses/syncs/{{$parameter[\"syncId\"]}}/transactions/{{$parameter[\"transactionId\"]}}/attachments"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /companies/{companyId}/sync/expenses/data/expense-transactions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Expenses"
					],
					"operation": [
						"Create Expense Dataset"
					]
				}
			}
		},
		{
			"displayName": "Items",
			"name": "items",
			"type": "json",
			"default": "[\n  {\n    \"currency\": \"GBP\",\n    \"id\": \"4d7c6929-7770-412b-91bb-44d3bc71d111\",\n    \"issueDate\": \"2022-10-23T00:00:00Z\",\n    \"lines\": [\n      {\n        \"accountRef\": {\n          \"id\": \"40e3e57c-2322-4898-966c-ca41adfd23fd\"\n        },\n        \"netAmount\": 110.42,\n        \"taxAmount\": 14.43,\n        \"taxRateRef\": {},\n        \"trackingRefs\": [\n          {}\n        ]\n      }\n    ],\n    \"merchantName\": \"Amazon UK\",\n    \"notes\": \"APPLE.COM/BILL - 09001077498 - Card Ending: 4590\",\n    \"type\": \"Payment\"\n  }\n]",
			"routing": {
				"send": {
					"property": "items",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Expenses"
					],
					"operation": [
						"Create Expense Dataset"
					]
				}
			}
		},
		{
			"displayName": "Auth Header API Key",
			"name": "security_auth_header",
			"type": "string",
			"default": "",
			"description": "The word \"Basic\" followed by a space and your API Key, base64 encoded, which can be found [here](https://app.codat.io/developers/api-keys)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Expenses"
					],
					"operation": [
						"Create Expense Dataset"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/sync/expenses/syncs/{syncId}/transactions/{transactionId}/attachments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Expenses"
					],
					"operation": [
						"Upload Attachment"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/sync/expenses/syncs/{syncId}/transactions/{transactionId}/attachments<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Expenses"
					],
					"operation": [
						"Upload Attachment"
					]
				}
			}
		},
		{
			"displayName": "Auth Header API Key",
			"name": "security_auth_header",
			"type": "string",
			"default": "",
			"description": "The word \"Basic\" followed by a space and your API Key, base64 encoded, which can be found [here](https://app.codat.io/developers/api-keys)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Expenses"
					],
					"operation": [
						"Upload Attachment"
					]
				}
			}
		},
];
