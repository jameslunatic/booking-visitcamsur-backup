let isLoaded = false;

export function useKommunicate() {
    if (isLoaded) return;

    isLoaded = true;
    console.log(isLoaded);
    
    (function (d, m) {
        const kommunicateSettings = {
            appId: "26e2f113569e44b63f37dba2c8e5d5893",
            popupWidget: true,
            automaticChatOpenOnNavigation: true,
        };

        const s = d.createElement("script");
        s.type = "text/javascript";
        s.async = true;
        s.src = "https://widget.kommunicate.io/kommunicate-widget-3.0.min.js";

        const h = d.getElementsByTagName("head")[0];
        h.appendChild(s);

        window.kommunicate = m;
        m._globals = kommunicateSettings;
    })(document, window.kommunicate || {});
}
