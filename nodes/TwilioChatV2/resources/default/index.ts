import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "List Credential",
					"value": "List Credential",
					"action": "List Credential",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Credentials"
						}
					}
				},
				{
					"name": "Create Credential",
					"value": "Create Credential",
					"action": "Create Credential",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Credentials"
						}
					}
				},
				{
					"name": "Delete Credential",
					"value": "Delete Credential",
					"action": "Delete Credential",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/Credentials/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Credential",
					"value": "Fetch Credential",
					"action": "Fetch Credential",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Credentials/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Credential",
					"value": "Update Credential",
					"action": "Update Credential",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Credentials/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Service",
					"value": "List Service",
					"action": "List Service",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services"
						}
					}
				},
				{
					"name": "Create Service",
					"value": "Create Service",
					"action": "Create Service",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services"
						}
					}
				},
				{
					"name": "List Binding",
					"value": "List Binding",
					"action": "List Binding",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Bindings"
						}
					}
				},
				{
					"name": "Delete Binding",
					"value": "Delete Binding",
					"action": "Delete Binding",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Bindings/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Binding",
					"value": "Fetch Binding",
					"action": "Fetch Binding",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Bindings/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Channel",
					"value": "List Channel",
					"action": "List Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels"
						}
					}
				},
				{
					"name": "Create Channel",
					"value": "Create Channel",
					"action": "Create Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels"
						}
					}
				},
				{
					"name": "List Invite",
					"value": "List Invite",
					"action": "List Invite",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Invites"
						}
					}
				},
				{
					"name": "Create Invite",
					"value": "Create Invite",
					"action": "Create Invite",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Invites"
						}
					}
				},
				{
					"name": "Delete Invite",
					"value": "Delete Invite",
					"action": "Delete Invite",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Invites/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Invite",
					"value": "Fetch Invite",
					"action": "Fetch Invite",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Invites/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Member",
					"value": "List Member",
					"action": "List Member",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Members"
						}
					}
				},
				{
					"name": "Create Member",
					"value": "Create Member",
					"action": "Create Member",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Members"
						}
					}
				},
				{
					"name": "Delete Member",
					"value": "Delete Member",
					"action": "Delete Member",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Members/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Member",
					"value": "Fetch Member",
					"action": "Fetch Member",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Members/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Member",
					"value": "Update Member",
					"action": "Update Member",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Members/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Message",
					"value": "List Message",
					"action": "List Message",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Messages"
						}
					}
				},
				{
					"name": "Create Message",
					"value": "Create Message",
					"action": "Create Message",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Messages"
						}
					}
				},
				{
					"name": "Delete Message",
					"value": "Delete Message",
					"action": "Delete Message",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Messages/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Message",
					"value": "Fetch Message",
					"action": "Fetch Message",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Messages/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Message",
					"value": "Update Message",
					"action": "Update Message",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Messages/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Channel Webhook",
					"value": "List Channel Webhook",
					"action": "List Channel Webhook",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Webhooks"
						}
					}
				},
				{
					"name": "Create Channel Webhook",
					"value": "Create Channel Webhook",
					"action": "Create Channel Webhook",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Webhooks"
						}
					}
				},
				{
					"name": "Delete Channel Webhook",
					"value": "Delete Channel Webhook",
					"action": "Delete Channel Webhook",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Webhooks/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Channel Webhook",
					"value": "Fetch Channel Webhook",
					"action": "Fetch Channel Webhook",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Webhooks/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Channel Webhook",
					"value": "Update Channel Webhook",
					"action": "Update Channel Webhook",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Webhooks/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Delete Channel",
					"value": "Delete Channel",
					"action": "Delete Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Channel",
					"value": "Fetch Channel",
					"action": "Fetch Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Channel",
					"value": "Update Channel",
					"action": "Update Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Channels/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Role",
					"value": "List Role",
					"action": "List Role",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Roles"
						}
					}
				},
				{
					"name": "Create Role",
					"value": "Create Role",
					"action": "Create Role",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Roles"
						}
					}
				},
				{
					"name": "Delete Role",
					"value": "Delete Role",
					"action": "Delete Role",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Roles/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Role",
					"value": "Fetch Role",
					"action": "Fetch Role",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Roles/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Role",
					"value": "Update Role",
					"action": "Update Role",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Roles/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List User",
					"value": "List User",
					"action": "List User",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Users"
						}
					}
				},
				{
					"name": "Create User",
					"value": "Create User",
					"action": "Create User",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Users"
						}
					}
				},
				{
					"name": "Delete User",
					"value": "Delete User",
					"action": "Delete User",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Users/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch User",
					"value": "Fetch User",
					"action": "Fetch User",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Users/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update User",
					"value": "Update User",
					"action": "Update User",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Users/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List User Binding",
					"value": "List User Binding",
					"action": "List User Binding",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Users/{{$parameter[\"UserSid\"]}}/Bindings"
						}
					}
				},
				{
					"name": "Delete User Binding",
					"value": "Delete User Binding",
					"action": "Delete User Binding",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Users/{{$parameter[\"UserSid\"]}}/Bindings/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch User Binding",
					"value": "Fetch User Binding",
					"action": "Fetch User Binding",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Users/{{$parameter[\"UserSid\"]}}/Bindings/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List User Channel",
					"value": "List User Channel",
					"action": "List User Channel",
					"description": "List all Channels for a given User.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Users/{{$parameter[\"UserSid\"]}}/Channels"
						}
					}
				},
				{
					"name": "Delete User Channel",
					"value": "Delete User Channel",
					"action": "Delete User Channel",
					"description": "Removes User from selected Channel.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Users/{{$parameter[\"UserSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}"
						}
					}
				},
				{
					"name": "Fetch User Channel",
					"value": "Fetch User Channel",
					"action": "Fetch User Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Users/{{$parameter[\"UserSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}"
						}
					}
				},
				{
					"name": "Update User Channel",
					"value": "Update User Channel",
					"action": "Update User Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"ServiceSid\"]}}/Users/{{$parameter[\"UserSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}"
						}
					}
				},
				{
					"name": "Delete Service",
					"value": "Delete Service",
					"action": "Delete Service",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/Services/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Service",
					"value": "Fetch Service",
					"action": "Fetch Service",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/Services/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Service",
					"value": "Update Service",
					"action": "Update Service",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/Services/{{$parameter[\"Sid\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/Credentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Credential"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Credential"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Credential"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Credential"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Credential"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Credentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Credential"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Credentials<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Credential"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Credential"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/Credentials/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Credential"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Credential resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Credential"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Credential"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Credentials/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Credential"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Credential resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Credential"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Credential"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Credentials/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Credential"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Credential resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Credential"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Credentials/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Credential"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Credential"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Bindings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Binding"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to read the Binding resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Binding"
					]
				}
			}
		},
		{
			"displayName": "Binding Type",
			"name": "BindingType",
			"description": "The push technology used by the Binding resources to read.  Can be: `apn`, `gcm`, or `fcm`.  See [push notification configuration](https://www.twilio.com/docs/chat/push-notification-configuration) for more info.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "BindingType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Binding"
					]
				}
			}
		},
		{
			"displayName": "Identity",
			"name": "Identity",
			"description": "The [User](https://www.twilio.com/docs/chat/rest/user-resource)'s `identity` value of the resources to read. See [access tokens](https://www.twilio.com/docs/chat/create-tokens) for more details.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Identity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Binding"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Binding"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Binding"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Binding"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Binding"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/Services/{ServiceSid}/Bindings/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Binding"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to delete the Binding resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Binding"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Binding resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Binding"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Binding"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Bindings/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Binding"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to fetch the Binding resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Binding"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Binding resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Binding"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Binding"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Channels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to read the Channel resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"description": "The visibility of the Channels to read. Can be: `public` or `private` and defaults to `public`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to create the Channel resource under.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "X Twilio Webhook Enabled",
			"name": "X-Twilio-Webhook-Enabled",
			"description": "The X-Twilio-Webhook-Enabled HTTP request header",
			"default": "true",
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Twilio-Webhook-Enabled": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Invites",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Invite"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to read the Invite resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Invite"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Invite resources to read belong to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Invite"
					]
				}
			}
		},
		{
			"displayName": "Identity",
			"name": "Identity",
			"description": "The [User](https://www.twilio.com/docs/chat/rest/user-resource)'s `identity` value of the resources to read. See [access tokens](https://www.twilio.com/docs/chat/create-tokens) for more details.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Identity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Invite"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Invite"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Invite"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Invite"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Invite"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Invites",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Invite"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to create the Invite resource under.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Invite"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the new Invite resource belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Invite"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Invites<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Invite"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Invite"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Invites/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Invite"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to delete the Invite resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Invite"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Invite resource to delete belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Invite"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Invite resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Invite"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Invite"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Invites/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Invite"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to fetch the Invite resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Invite"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Invite resource to fetch belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Invite"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Invite resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Invite"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Invite"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to read the Member resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Member resources to read belong to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "Identity",
			"name": "Identity",
			"description": "The [User](https://www.twilio.com/docs/chat/rest/user-resource)'s `identity` value of the Member resources to read. See [access tokens](https://www.twilio.com/docs/chat/create-tokens) for more details.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Identity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Member"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to create the Member resource under.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Member"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the new Member resource belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Member"
					]
				}
			}
		},
		{
			"displayName": "X Twilio Webhook Enabled",
			"name": "X-Twilio-Webhook-Enabled",
			"description": "The X-Twilio-Webhook-Enabled HTTP request header",
			"default": "true",
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Twilio-Webhook-Enabled": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Member"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Members<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Member"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Member"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Members/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Member"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to delete the Member resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Member"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Member resource to delete belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Member"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Member resource to delete. This value can be either the Member's `sid` or its `identity` value.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Member"
					]
				}
			}
		},
		{
			"displayName": "X Twilio Webhook Enabled",
			"name": "X-Twilio-Webhook-Enabled",
			"description": "The X-Twilio-Webhook-Enabled HTTP request header",
			"default": "true",
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Twilio-Webhook-Enabled": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Member"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Member"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Members/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Member"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to fetch the Member resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Member"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Member resource to fetch belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Member"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Member resource to fetch. This value can be either the Member's `sid` or its `identity` value.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Member"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Member"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Members/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Member"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to update the Member resource in.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Member"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Member resource to update belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Member"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Member resource to update. This value can be either the Member's `sid` or its `identity` value.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Member"
					]
				}
			}
		},
		{
			"displayName": "X Twilio Webhook Enabled",
			"name": "X-Twilio-Webhook-Enabled",
			"description": "The X-Twilio-Webhook-Enabled HTTP request header",
			"default": "true",
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Twilio-Webhook-Enabled": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Member"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Members/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Member"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Member"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Messages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to read the Message resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Message resource to read belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "Order",
			"description": "The sort order of the returned messages. Can be: `asc` (ascending) or `desc` (descending) with `asc` as the default.",
			"default": "asc",
			"type": "options",
			"options": [
				{
					"name": "Asc",
					"value": "asc"
				},
				{
					"name": "Desc",
					"value": "desc"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Messages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to create the Message resource under.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the new Message resource belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message"
					]
				}
			}
		},
		{
			"displayName": "X Twilio Webhook Enabled",
			"name": "X-Twilio-Webhook-Enabled",
			"description": "The X-Twilio-Webhook-Enabled HTTP request header",
			"default": "true",
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Twilio-Webhook-Enabled": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Messages<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Messages/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Message"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to delete the Message resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Message"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Message resource to delete belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Message"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Message resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Message"
					]
				}
			}
		},
		{
			"displayName": "X Twilio Webhook Enabled",
			"name": "X-Twilio-Webhook-Enabled",
			"description": "The X-Twilio-Webhook-Enabled HTTP request header",
			"default": "true",
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Twilio-Webhook-Enabled": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Message"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Message"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Messages/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Message"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to fetch the Message resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Message"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Message resource to fetch belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Message"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Message resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Message"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Message"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Messages/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Message"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to update the Message resource in.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Message"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Message resource to update belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Message"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Message resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Message"
					]
				}
			}
		},
		{
			"displayName": "X Twilio Webhook Enabled",
			"name": "X-Twilio-Webhook-Enabled",
			"description": "The X-Twilio-Webhook-Enabled HTTP request header",
			"default": "true",
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Twilio-Webhook-Enabled": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Message"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Messages/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Message"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Message"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Webhooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) with the Channel to read the resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Channel Webhook resources to read belong to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Webhooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) with the Channel to create the Webhook resource under.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the new Channel Webhook resource belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Webhooks<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Webhooks/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) with the Channel to delete the Webhook resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Channel Webhook resource to delete belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Channel Webhook resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Webhooks/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) with the Channel to fetch the Webhook resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Channel Webhook resource to fetch belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Channel Webhook resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Webhooks/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) with the Channel that has the Webhook resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) the Channel Webhook resource to update belongs to. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Channel Webhook resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{ChannelSid}/Webhooks/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel Webhook"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/Services/{ServiceSid}/Channels/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to delete the resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Channel resource to delete.  This value can be either the `sid` or the `unique_name` of the Channel resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel"
					]
				}
			}
		},
		{
			"displayName": "X Twilio Webhook Enabled",
			"name": "X-Twilio-Webhook-Enabled",
			"description": "The X-Twilio-Webhook-Enabled HTTP request header",
			"default": "true",
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Twilio-Webhook-Enabled": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Channels/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Channel"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to fetch the Channel resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Channel"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Channel resource to fetch. This value can be either the `sid` or the `unique_name` of the Channel resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to update the Channel resource in.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Channel resource to update. This value can be either the `sid` or the `unique_name` of the Channel resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "X Twilio Webhook Enabled",
			"name": "X-Twilio-Webhook-Enabled",
			"description": "The X-Twilio-Webhook-Enabled HTTP request header",
			"default": "true",
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Twilio-Webhook-Enabled": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Channels/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Roles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Role"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to read the Role resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Role"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Role"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Role"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Role"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Role"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Roles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Role"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to create the Role resource under.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Role"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Roles<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Role"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Role"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/Services/{ServiceSid}/Roles/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Role"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to delete the Role resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Role"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Role resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Role"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Role"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Roles/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Role"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to fetch the Role resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Role"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Role resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Role"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Role"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Roles/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Role"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to update the Role resource in.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Role"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Role resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Role"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Roles/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Role"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Role"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to read the User resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to create the User resource under.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "X Twilio Webhook Enabled",
			"name": "X-Twilio-Webhook-Enabled",
			"description": "The X-Twilio-Webhook-Enabled HTTP request header",
			"default": "true",
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Twilio-Webhook-Enabled": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Users<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/Services/{ServiceSid}/Users/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to delete the User resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the User resource to delete. This value can be either the `sid` or the `identity` of the User resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Users/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch User"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to fetch the User resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch User"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the User resource to fetch. This value can be either the `sid` or the `identity` of the User resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch User"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch User"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Users/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to update the User resource in.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the User resource to update. This value can be either the `sid` or the `identity` of the User resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
		{
			"displayName": "X Twilio Webhook Enabled",
			"name": "X-Twilio-Webhook-Enabled",
			"description": "The X-Twilio-Webhook-Enabled HTTP request header",
			"default": "true",
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Twilio-Webhook-Enabled": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Users/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Users/{UserSid}/Bindings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Binding"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to read the User Binding resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Binding"
					]
				}
			}
		},
		{
			"displayName": "User Sid",
			"name": "UserSid",
			"required": true,
			"description": "The SID of the [User](https://www.twilio.com/docs/chat/rest/user-resource) with the User Binding resources to read.  See [push notification configuration](https://www.twilio.com/docs/chat/push-notification-configuration) for more info.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Binding"
					]
				}
			}
		},
		{
			"displayName": "Binding Type",
			"name": "BindingType",
			"description": "The push technology used by the User Binding resources to read. Can be: `apn`, `gcm`, or `fcm`.  See [push notification configuration](https://www.twilio.com/docs/chat/push-notification-configuration) for more info.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "BindingType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Binding"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Binding"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Binding"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Binding"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Binding"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/Services/{ServiceSid}/Users/{UserSid}/Bindings/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Binding"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to delete the User Binding resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Binding"
					]
				}
			}
		},
		{
			"displayName": "User Sid",
			"name": "UserSid",
			"required": true,
			"description": "The SID of the [User](https://www.twilio.com/docs/chat/rest/user-resource) with the User Binding resources to delete.  See [push notification configuration](https://www.twilio.com/docs/chat/push-notification-configuration) for more info.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Binding"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the User Binding resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Binding"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Binding"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Users/{UserSid}/Bindings/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch User Binding"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to fetch the User Binding resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch User Binding"
					]
				}
			}
		},
		{
			"displayName": "User Sid",
			"name": "UserSid",
			"required": true,
			"description": "The SID of the [User](https://www.twilio.com/docs/chat/rest/user-resource) with the User Binding resource to fetch.  See [push notification configuration](https://www.twilio.com/docs/chat/push-notification-configuration) for more info.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch User Binding"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the User Binding resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch User Binding"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch User Binding"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Users/{UserSid}/Channels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Channel"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to read the User Channel resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Channel"
					]
				}
			}
		},
		{
			"displayName": "User Sid",
			"name": "UserSid",
			"required": true,
			"description": "The SID of the [User](https://www.twilio.com/docs/chat/rest/user-resource) to read the User Channel resources from. This value can be either the `sid` or the `identity` of the User resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Channel"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Channel"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Channel"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Channel"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/Services/{ServiceSid}/Users/{UserSid}/Channels/{ChannelSid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Channel"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/api/chat/rest/services) to read the resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Channel"
					]
				}
			}
		},
		{
			"displayName": "User Sid",
			"name": "UserSid",
			"required": true,
			"description": "The SID of the [User](https://www.twilio.com/docs/api/chat/rest/users) to read the User Channel resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/api/chat/rest/channels) the resource belongs to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Channel"
					]
				}
			}
		},
		{
			"displayName": "X Twilio Webhook Enabled",
			"name": "X-Twilio-Webhook-Enabled",
			"description": "The X-Twilio-Webhook-Enabled HTTP request header",
			"default": "true",
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Twilio-Webhook-Enabled": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{ServiceSid}/Users/{UserSid}/Channels/{ChannelSid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch User Channel"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to fetch the User Channel resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch User Channel"
					]
				}
			}
		},
		{
			"displayName": "User Sid",
			"name": "UserSid",
			"required": true,
			"description": "The SID of the [User](https://www.twilio.com/docs/chat/rest/user-resource) to fetch the User Channel resource from. This value can be either the `sid` or the `identity` of the User resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch User Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) that has the User Channel to fetch. This value can be either the `sid` or the `unique_name` of the Channel to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch User Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch User Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Users/{UserSid}/Channels/{ChannelSid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Channel"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to update the User Channel resource in.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Channel"
					]
				}
			}
		},
		{
			"displayName": "User Sid",
			"name": "UserSid",
			"required": true,
			"description": "The SID of the [User](https://www.twilio.com/docs/chat/rest/user-resource) to update the User Channel resource from. This value can be either the `sid` or the `identity` of the User resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The SID of the [Channel](https://www.twilio.com/docs/chat/channels) with the User Channel resource to update. This value can be the Channel resource's `sid` or `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{ServiceSid}/Users/{UserSid}/Channels/{ChannelSid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Channel"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/Services/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Service resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/Services/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Service"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Service resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Service"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Service resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/Services/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service"
					]
				}
			}
		},
];
