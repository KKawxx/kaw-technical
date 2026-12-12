# Runtime Requirements

Node.js: 26.15.0
npm: 11.21.3

The repository's .nvmrc is the Node.js version source for local development and GitHub Actions.

## Installation

~~~bash
nvm install 26.15.0
nvm use 26.15.0
npm install -g npm@11.21.3
npm ci
~~~

## Development

~~~bash
npm run dev
~~~

## Quality checks

~~~bash
npm run typecheck
npm run lint
npm run test:run
npm run content:validate
npm run build
~~~

## Production server

~~~bash
npm run start
~~~

Run npm run start only after a successful production build.

Use npm ci for reproducible installs from package-lock.json. Do not delete or regenerate the lockfile as part of ordinary UI or documentation work.
