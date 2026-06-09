import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { pdfDescription } from './resources/pdf';

export class Pdfbroker implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Pdfbroker',
		name: 'N8nDevPdfbroker',
		icon: { light: 'file:./pdfbroker.svg', dark: 'file:./pdfbroker.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'PdfBroker.io is an api for creating pdf files from Xsl-Fo or Html and other useful pdf utilities',
		defaults: { name: 'Pdfbroker' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevPdfbrokerApi',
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
					"name": "PDF",
					"value": "PDF",
					"description": ""
				}
			],
			"default": ""
		},
		...pdfDescription
		],
	};
}
