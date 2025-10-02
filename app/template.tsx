// app/template.tsx
"use client";

import { useEffect } from "react";

export default function Template({ children }: Readonly<{children: React.ReactNode}>) {
    useEffect(() => {
        // Allow service worker on localhost for development/testing
        // In production, remove this comment and uncomment the check below
        // if (document.domain === "localhost") {
        //     return;
        // }

        if (!('serviceWorker' in navigator)) {
            console.error("Service workers are not supported.");
            return;
        }

        navigator.serviceWorker
            .register("/service-worker.js")
            .then((registration) => {
                console.log("Service worker registration succeeded:", registration);
                if (registration.installing) console.log("SW status: installing");
                if (registration.waiting) console.log("SW status: waiting");
                if (registration.active) console.log("SW status: active");
            })
            .catch((error) => console.error(`Service worker registration failed: ${error}`));
    }, []);

    return <>{children}</>;
}
