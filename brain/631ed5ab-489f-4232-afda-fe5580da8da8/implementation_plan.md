# OBO Token Generation Plan (Node.js)

The goal is to create a Node.js script that takes a user token and generates an On-Behalf-Of (OBO) token using `@azure/msal-node`.

## User Review Required
None specific. User will need to provide `clientId`, `clientSecret`, `tenantId`, and the `userAssertion` (the user's token).

## Proposed Changes

### New Files
#### [NEW] [get_obo_token.js](file:///C:/Users/Nikhil/.gemini/antigravity/scratch/get_obo_token.js)
A Node.js script that:
- Imports `@azure/msal-node`
- Configures `ConfidentialClientApplication`
- Calls `acquireTokenOnBehalfOf`
- defined with placeholders for credentials

#### [NEW] [package.json](file:///C:/Users/Nikhil/.gemini/antigravity/scratch/package.json)
- `@azure/msal-node` dependency

## Verification Plan
### Automated Tests
- `npm install`
- `node get_obo_token.js` (will fail without real creds, but verifies import/syntax)

