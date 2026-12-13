export const ERR_CANNOT_CONNECT = 1;
export const ERR_INVALID_AUTH = 2;
export const ERR_CONNECTION_LOST = 3;
export const ERR_HASS_HOST_REQUIRED = 4;
export const ERR_INVALID_HTTPS_TO_HTTP = 5;
export const ERR_INVALID_AUTH_CALLBACK = 6;
/**
 * Whether a rejection means the connection was lost, either as the bare
 * ERR_CONNECTION_LOST code or as an error result with that code.
 */
export const isConnectionLost = (err) => { var _a; return err === ERR_CONNECTION_LOST ||
    ((_a = err === null || err === void 0 ? void 0 : err.error) === null || _a === void 0 ? void 0 : _a.code) ===
        ERR_CONNECTION_LOST; };
