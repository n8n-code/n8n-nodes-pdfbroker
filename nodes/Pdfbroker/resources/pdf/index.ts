import type { INodeProperties } from 'n8n-workflow';

export const pdfDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					]
				}
			},
			"options": [
				{
					"name": "GET API PDF",
					"value": "GET API PDF",
					"action": "Basic method to verify api is up and running",
					"description": "Basic method to verify api is up and running",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/pdf"
						}
					}
				},
				{
					"name": "POST API PDF Pdfconcat",
					"value": "POST API PDF Pdfconcat",
					"action": "Concatenate multiple pdf files into single pdf file..",
					"description": "Concatenate multiple pdf files into single pdf file..",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/pdf/pdfconcat"
						}
					}
				},
				{
					"name": "POST API PDF Pdftoimage",
					"value": "POST API PDF Pdftoimage",
					"action": "Generate an image of to provided pdf file",
					"description": "Generate an image of to provided pdf file",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/pdf/pdftoimage"
						}
					}
				},
				{
					"name": "POST API PDF Pdfwritestring",
					"value": "POST API PDF Pdfwritestring",
					"action": "Write text on a page in a pdf document.",
					"description": "Write text on a page in a pdf document.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/pdf/pdfwritestring"
						}
					}
				},
				{
					"name": "POST API PDF Wkhtmltopdf",
					"value": "POST API PDF Wkhtmltopdf",
					"action": "Generate pdf file from url using the excellent tool wkhtmltopdf.",
					"description": "Generate pdf file from url using the excellent tool wkhtmltopdf.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/pdf/wkhtmltopdf"
						}
					}
				},
				{
					"name": "POST API PDF Xslfo",
					"value": "POST API PDF Xslfo",
					"action": "Create pdf-file from complete XSL-FO document.",
					"description": "Create pdf-file from complete XSL-FO document.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/pdf/xslfo"
						}
					}
				},
				{
					"name": "POST API PDF Xslfowithtransform",
					"value": "POST API PDF Xslfowithtransform",
					"action": "Create pdf-file from transforming xml document with Xsl-Fo transform document.",
					"description": "Create pdf-file from transforming xml document with Xsl-Fo transform document.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/pdf/xslfowithtransform"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/pdf",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"GET API PDF"
					]
				}
			}
		},
		{
			"displayName": "POST /api/pdf/pdfconcat",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Pdfconcat"
					]
				}
			}
		},
		{
			"displayName": "PDF Documents As Base 64 String",
			"name": "PdfDocumentsAsBase64String",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of Pdf documents encoded as Base64 strings.",
			"routing": {
				"send": {
					"property": "PdfDocumentsAsBase64String",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Pdfconcat"
					]
				}
			}
		},
		{
			"displayName": "POST /api/pdf/pdftoimage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Pdftoimage"
					]
				}
			}
		},
		{
			"displayName": "Options",
			"name": "Options",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "Options",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Pdftoimage"
					]
				}
			}
		},
		{
			"displayName": "PDF File Base 64 String",
			"name": "PdfFileBase64String",
			"type": "string",
			"default": "",
			"description": "The pdf file to generate image from, as Base64 encoded string.",
			"routing": {
				"send": {
					"property": "PdfFileBase64String",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Pdftoimage"
					]
				}
			}
		},
		{
			"displayName": "POST /api/pdf/pdfwritestring",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Pdfwritestring"
					]
				}
			}
		},
		{
			"displayName": "Font File Base 64 String",
			"name": "FontFileBase64String",
			"type": "string",
			"default": "",
			"description": "System fonts are available, but you can provide your own font file to be embedded in the pdf document. Send font as Base64 encoded string.",
			"routing": {
				"send": {
					"property": "FontFileBase64String",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Pdfwritestring"
					]
				}
			}
		},
		{
			"displayName": "Options",
			"name": "Options",
			"type": "json",
			"default": "{\n  \"Font\": {},\n  \"TextColor\": {}\n}",
			"description": "Options for writing string in pdf page;",
			"routing": {
				"send": {
					"property": "Options",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Pdfwritestring"
					]
				}
			}
		},
		{
			"displayName": "PDF File Base 64 String",
			"name": "PdfFileBase64String",
			"type": "string",
			"default": "",
			"description": "The pdf file to add text to, as Base64 encoded string.",
			"routing": {
				"send": {
					"property": "PdfFileBase64String",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Pdfwritestring"
					]
				}
			}
		},
		{
			"displayName": "POST /api/pdf/wkhtmltopdf",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Wkhtmltopdf"
					]
				}
			}
		},
		{
			"displayName": "HTML Base 64 String",
			"name": "HtmlBase64String",
			"type": "string",
			"default": "",
			"description": "Base64 encoded string with html. If property Url is set, it will be used, not HtmlBase64String.",
			"routing": {
				"send": {
					"property": "HtmlBase64String",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Wkhtmltopdf"
					]
				}
			}
		},
		{
			"displayName": "Resources",
			"name": "Resources",
			"type": "json",
			"default": "{}",
			"description": "This is a set of key-value pairs of digital resources like images that is referenced in the HtmlBase64String document. It uses the filename including relative path as key and the data is provided as a Base64 encoded string.",
			"routing": {
				"send": {
					"property": "Resources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Wkhtmltopdf"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "Url",
			"type": "string",
			"default": "",
			"description": "The url to generate pdf from. Url has precedence over HtmlBase64String value if both are set.",
			"routing": {
				"send": {
					"property": "Url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Wkhtmltopdf"
					]
				}
			}
		},
		{
			"displayName": "Wk HTML To PDF Arguments",
			"name": "WkHtmlToPdfArguments",
			"type": "json",
			"default": "{}",
			"description": "Command line arguments passed to wkhtmltopdf.",
			"routing": {
				"send": {
					"property": "WkHtmlToPdfArguments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Wkhtmltopdf"
					]
				}
			}
		},
		{
			"displayName": "POST /api/pdf/xslfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Xslfo"
					]
				}
			}
		},
		{
			"displayName": "Fo Document Base 64 String",
			"name": "FoDocumentBase64String",
			"type": "string",
			"default": "",
			"description": "This is the complete XSL-FO document provided using Base64 encoding.",
			"routing": {
				"send": {
					"property": "FoDocumentBase64String",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Xslfo"
					]
				}
			}
		},
		{
			"displayName": "Metadata",
			"name": "Metadata",
			"type": "json",
			"default": "{\n  \"Keywords\": [\n    null\n  ]\n}",
			"description": "Enter meta data for pdf document",
			"routing": {
				"send": {
					"property": "Metadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Xslfo"
					]
				}
			}
		},
		{
			"displayName": "Resources",
			"name": "Resources",
			"type": "json",
			"default": "{}",
			"description": "This is a set of key-value pairs of digital resources like images that is referenced in the XSL-FO document. It uses the filename as key and the data is provided as a Base64 encoded string.",
			"routing": {
				"send": {
					"property": "Resources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Xslfo"
					]
				}
			}
		},
		{
			"displayName": "POST /api/pdf/xslfowithtransform",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Xslfowithtransform"
					]
				}
			}
		},
		{
			"displayName": "Fo Document Base 64 String",
			"name": "FoDocumentBase64String",
			"type": "string",
			"default": "",
			"description": "This is the complete XSL-FO document provided using Base64 encoding.",
			"routing": {
				"send": {
					"property": "FoDocumentBase64String",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Xslfowithtransform"
					]
				}
			}
		},
		{
			"displayName": "Metadata",
			"name": "Metadata",
			"type": "json",
			"default": "{\n  \"Keywords\": [\n    null\n  ]\n}",
			"description": "Enter meta data for pdf document",
			"routing": {
				"send": {
					"property": "Metadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Xslfowithtransform"
					]
				}
			}
		},
		{
			"displayName": "Resources",
			"name": "Resources",
			"type": "json",
			"default": "{}",
			"description": "This is a set of key-value pairs of digital resources like images that is referenced in the XSL-FO document. It uses the filename as key and the data is provided as a Base64 encoded string.",
			"routing": {
				"send": {
					"property": "Resources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Xslfowithtransform"
					]
				}
			}
		},
		{
			"displayName": "XML Data Document Base 64 String",
			"name": "XmlDataDocumentBase64String",
			"type": "string",
			"default": "",
			"description": "This is xml data document on which the XSL-FO transform document is applied. Provided using Base64 encoding.",
			"routing": {
				"send": {
					"property": "XmlDataDocumentBase64String",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"PDF"
					],
					"operation": [
						"POST API PDF Xslfowithtransform"
					]
				}
			}
		},
];
