# Micro Frontend Demo with Webpack 5 Module Federation

This is a demonstration project showcasing Micro Frontend architecture using Webpack 5's Module Federation. The project consists of two applications:

1. Host Application (Container) - Port 3000
2. Remote Application - Port 3001

## Project Structure

```
micro-frontend-demo/
├── host/                 # Host application
│   ├── src/             # Source code
│   ├── public/          # Static assets
│   ├── package.json     # Dependencies configuration
│   └── webpack.config.js # Webpack configuration
├── remote/              # Remote application
│   ├── src/            # Source code
│   ├── public/         # Static assets
│   ├── package.json    # Dependencies configuration
│   └── webpack.config.js # Webpack configuration
└── package.json        # Root configuration
```

## Features

- React 18 with TypeScript
- Webpack 5 Module Federation
- Shared components between applications
- React Router for navigation
- Hot Module Replacement (HMR)
- Styled components

## Shared Components

The remote application exposes two components for use in the host application:

1. Button - A customized button component with styling
2. Counter - A counter component with increment and reset functionality

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start both applications:

   ```bash
   npm start
   ```

After running:

- Host application: http://localhost:3000
- Remote application: http://localhost:3001

## Available Scripts

- `npm start` - Runs both applications
- `npm run start:host` - Runs only the host application
- `npm run start:remote` - Runs only the remote application
- `npm run build` - Builds both applications

## Module Federation Configuration

The project uses Webpack 5's Module Federation to share components:

### Host Application (Container)

```javascript
// webpack.config.js
new ModuleFederationPlugin({
  name: "host",
  remotes: {
    remote: "remote@http://localhost:3001/remoteEntry.js",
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
    "react-router-dom": { singleton: true },
  },
});
```

## Using Remote Components

In the host application, remote components are imported and used as follows:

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

   - React, ReactDOM, and React Router DOM are shared between applications
   - Using singleton to avoid duplicate instances

3. **Lazy Loading**

   - Remote components are loaded lazily through React.Suspense
   - Helps optimize performance and reduce initial bundle size

4. **Styling**
   - CSS is handled through style-loader and css-loader
   - Inline styles are used in this demo for simplicity

## Key Benefits

1. **Independent Deployment**

   - Each application can be developed and deployed independently
   - Reduces deployment risks and coordination overhead

2. **Team Autonomy**

   - Different teams can work on different applications
   - Teams can choose their own development pace

3. **Scalable Architecture**
   - Easy to add new features as separate applications
   - Maintainable codebase with clear boundaries

## References

- [Webpack 5 Module Federation](https://webpack.js.org/concepts/module-federation/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
