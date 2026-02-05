export const END_POINTS = {
    prod: {
        ws: "wss://web-be-app-sc-insight.azurewebsites.net/ws",
        // endpoint: "https://web-be-app-sc-insight.azurewebsites.net",
        endpoint: "https://customer-service-insight-gud6embggjgnf3g3.centralindia-01.azurewebsites.net/",
    },
    dev: {
        ws: "ws://127.0.0.1:8000/ws",
        endpoint: "http://127.0.0.1:8000"
    }
}

export const BASE_URL = END_POINTS['prod']