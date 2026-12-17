// Pseudocode:
//   on Vercel, each file in api/ becomes a function (code that runs only
//   when a request comes in)
//   -> vercel.json sends every /api/... request to this one
//   -> hand it to the same Express app we run locally and in tests
//   Vercel serves the built React app itself, so Express only answers the API
//
// Vercel's build runs `npm run build:api` first, which bundles the server
// into one file. Without the bundle, Node cannot find our imports, because
// they leave off the .js ending.

export { default } from '../build/server.js'
