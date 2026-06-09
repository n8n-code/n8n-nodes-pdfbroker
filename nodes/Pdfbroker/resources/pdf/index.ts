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
						"Pdf"
					]
				}
			},
			"options": [
				{
					"name": "GET Api Pdf",
					"value": "GET Api Pdf",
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
					"name": "POST Api Pdf Pdfconcat",
					"value": "POST Api Pdf Pdfconcat",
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
					"name": "POST Api Pdf Pdftoimage",
					"value": "POST Api Pdf Pdftoimage",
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
					"name": "POST Api Pdf Pdfwritestring",
					"value": "POST Api Pdf Pdfwritestring",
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
					"name": "POST Api Pdf Wkhtmltopdf",
					"value": "POST Api Pdf Wkhtmltopdf",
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
					"name": "POST Api Pdf Xslfo",
					"value": "POST Api Pdf Xslfo",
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
					"name": "POST Api Pdf Xslfowithtransform",
					"value": "POST Api Pdf Xslfowithtransform",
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
						"Pdf"
					],
					"operation": [
						"GET Api Pdf"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Pdfconcat"
					]
				}
			}
		},
		{
			"displayName": "Pdf Documents As Base 64 String",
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Pdfconcat"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Pdftoimage"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Pdftoimage"
					]
				}
			}
		},
		{
			"displayName": "Pdf File Base 64 String",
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Pdftoimage"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Pdfwritestring"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Pdfwritestring"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Pdfwritestring"
					]
				}
			}
		},
		{
			"displayName": "Pdf File Base 64 String",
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Pdfwritestring"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Wkhtmltopdf"
					]
				}
			}
		},
		{
			"displayName": "Html Base 64 String",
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Wkhtmltopdf"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Wkhtmltopdf"
					]
				}
			}
		},
		{
			"displayName": "Url",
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Wkhtmltopdf"
					]
				}
			}
		},
		{
			"displayName": "Wk Html To Pdf Arguments",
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Wkhtmltopdf"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Xslfo"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Xslfo"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Xslfo"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Xslfo"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Xslfowithtransform"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Xslfowithtransform"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Xslfowithtransform"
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Xslfowithtransform"
					]
				}
			}
		},
		{
			"displayName": "Xml Data Document Base 64 String",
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
						"Pdf"
					],
					"operation": [
						"POST Api Pdf Xslfowithtransform"
					]
				}
			}
		},
];
