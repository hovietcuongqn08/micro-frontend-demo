# Micro Frontend Demo with Webpack 5 Module Federation

This is a demonstration project showcasing Micro Frontend architecture using Webpack 5's Module Federation. The project consists of multiple applications:

1. Host1 Application (Webpack 5) - Port 3001
2. Host2 Application (Webpack 5) - Port 3002
3. Remote Application (Webpack 5) - Port 3000

## Project Structure

```
micro-frontend-demo/
├── host1/                # Host1 application (Webpack 5)
│   ├── src/             # Source code
│   ├── public/          # Static assets
│   ├── package.json     # Dependencies configuration
│   └── webpack.config.js # Webpack configuration
├── host2/               # Host2 application (Webpack 5)
│   ├── src/             # Source code
│   ├── public/          # Static assets
│   ├── package.json     # Dependencies configuration
│   └── webpack.config.js # Webpack configuration
├── remote/              # Remote application
│   ├── src/            # Source code
│   │   └── components/ # Shared components
│   ├── public/         # Static assets
│   ├── package.json    # Dependencies configuration
│   └── webpack.config.js # Webpack configuration
└── package.json        # Root configuration (Workspace)
```

## Features

- React 19 with TypeScript
- Webpack 5 Module Federation
- Shared components between applications
- React Router for navigation
- Hot Module Replacement (HMR)
- Yarn Workspaces for monorepo management

## Tech Stack

- React: 19.1.1
- React DOM: 19.1.1
- TypeScript: 5.9.2
- Webpack: 5.101.3
- React Router DOM: 7.9.1

## Shared Components

The remote application exposes components for use in the host applications:

1. Button - A customized button component with styling
2. Counter - A counter component with increment and reset functionality

## Getting Started

1. Install dependencies:

   ```bash
   yarn install
   ```

2. Start all applications:

   ```bash
   yarn start
   ```

After running:

- Remote application: http://localhost:3000
- Host1 application: http://localhost:3001
- Host2 application: http://localhost:3002

## Available Scripts

- `yarn start` - Runs all applications
- `yarn start:host1` - Runs only host1 application
- `yarn start:host2` - Runs only host2 application
- `yarn start:remote` - Runs only the remote application
- `yarn build` - Builds all applications

## Module Federation Configuration

The project uses Webpack 5's Module Federation to share components:

### Host Applications

```javascript
// webpack.config.js
new ModuleFederationPlugin({
  name: "host",
  remotes: {
    remote: "remote@http://localhost:3000/remoteEntry.js",
  },
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
    "react-router-dom": { singleton: true },
  },
});
```

### Remote Application

```javascript
// webpack.config.js
new ModuleFederationPlugin({
  name: "remote",
  filename: "remoteEntry.js",
  exposes: {
    "./Button": "./src/components/Button",
    "./Counter": "./src/components/Counter",
  },
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
  },
});
```

## Using Remote Components

In the host applications, remote components are imported and used as follows:

```typescript
// Lazy loading remote components
const RemoteButton = React.lazy(() => import("remote/Button"));
const RemoteCounter = React.lazy(() => import("remote/Counter"));

// Using with Suspense
<React.Suspense fallback="Loading...">
  <RemoteButton />
  <RemoteCounter />
</React.Suspense>;
```

## Technical Notes

1. **TypeScript**

   - Project uses TypeScript for type safety
   - Webpack is configured to handle TypeScript files

2. **Shared Dependencies**

   - React and ReactDOM are shared between applications
   - Using singleton to avoid duplicate instances

3. **Lazy Loading**

   - Remote components are loaded lazily through React.Suspense
   - Helps optimize performance and reduce initial bundle size

4. **Styling**
   - CSS modules in Webpack applications
   - Consistent styling across applications

## Key Benefits

1. **Independent Deployment**

   - Each application can be developed and deployed independently
   - Reduces deployment risks and coordination overhead

2. **Team Autonomy**

   - Different teams can work on different applications
   - Teams can choose their own development pace and tech stack

3. **Scalable Architecture**

   - Easy to add new features as separate applications
   - Maintainable codebase with clear boundaries

4. **Performance**
   - Shared dependencies reduce bundle size
   - Lazy loading for optimal performance
   - Independent optimization per application

## References

- [Webpack 5 Module Federation](https://webpack.js.org/concepts/module-federation/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Module Federation Examples](https://github.com/module-federation/module-federation-examples)
