import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class CodatSyncForExpensesApi implements ICredentialType {
        name = 'N8nDevCodatSyncForExpensesApi';

        displayName = 'Codat Sync For Expenses API';

        icon: Icon = { light: 'file:../nodes/CodatSyncForExpenses/codat-sync-for-expenses.svg', dark: 'file:../nodes/CodatSyncForExpenses/codat-sync-for-expenses.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.codat.io',
                        required: true,
                        placeholder: 'https://api.codat.io',
                        description: 'The base URL of your Codat Sync For Expenses API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
