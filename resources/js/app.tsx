import '../css/app.css';


import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { initializeTheme } from './hooks/use-appearance';
import { registerLicense } from '@syncfusion/ej2-base';
import * as Sentry from "@sentry/react";
import { configureEcho } from '@laravel/echo-react';

configureEcho({
    broadcaster: 'reverb',
});
registerLicense(import.meta.env.VITE_SYNCFUSION_LICENSE_KEY);
const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

Sentry.init({
  dsn: "https://cd64213fabf813884122a65627a41586@o4509875228901376.ingest.de.sentry.io/4509945301499984",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true
});
// Add this button component to your app to test Sentry's error tracking

createInertiaApp({
    title: (title) => title ? `${title} - ${appName}` : appName,
    resolve: (name) => resolvePageComponent(`./pages/${name}.tsx`, import.meta.glob('./pages/**/*.tsx')),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(<App {...props} />);
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on load...
initializeTheme();
