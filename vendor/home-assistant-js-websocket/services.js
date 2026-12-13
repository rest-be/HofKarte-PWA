import { getCollection } from "./collection.js";
import { getServices } from "./commands.js";
import { isConnectionLost } from "./errors.js";
// Time to wait for more registrations before fetching all services again
const FETCH_DEBOUNCE = 5000; // 5 seconds
function processServiceRegistered(store, event, scheduleFetch) {
    var _a;
    const state = store.state;
    if (state === undefined)
        return;
    const { domain, service } = event.data;
    if (!((_a = state[domain]) === null || _a === void 0 ? void 0 : _a[service])) {
        const domainInfo = Object.assign(Object.assign({}, state[domain]), { [service]: { description: "", fields: {} } });
        store.setState({ [domain]: domainInfo });
    }
    scheduleFetch();
}
function processServiceRemoved(state, event) {
    if (state === undefined)
        return null;
    const { domain, service } = event.data;
    const curDomainInfo = state[domain];
    if (!curDomainInfo || !(service in curDomainInfo))
        return null;
    const domainInfo = {};
    Object.keys(curDomainInfo).forEach((sKey) => {
        if (sKey !== service)
            domainInfo[sKey] = curDomainInfo[sKey];
    });
    return { [domain]: domainInfo };
}
const fetchServices = (conn) => getServices(conn);
const subscribeUpdates = (conn, store) => {
    // One debounced fetch per collection, so connections don't share a timer
    // and tearing the collection down can cancel a pending fetch.
    let fetchTimer;
    // Set on teardown. A fetch that is already in flight must not write into
    // the cleared store, the next subscriber would start from stale state.
    let disposed = false;
    const scheduleFetch = () => {
        if (disposed) {
            return;
        }
        clearTimeout(fetchTimer);
        fetchTimer = setTimeout(() => {
            fetchTimer = undefined;
            fetchServices(conn)
                .then((services) => {
                if (!disposed) {
                    store.setState(services, true);
                }
            })
                .catch((err) => {
                // The collection refreshes itself once the connection is back.
                if (!isConnectionLost(err)) {
                    throw err;
                }
            });
        }, FETCH_DEBOUNCE);
    };
    return Promise.all([
        conn.subscribeEvents((ev) => processServiceRegistered(store, ev, scheduleFetch), "service_registered"),
        conn.subscribeEvents(store.action(processServiceRemoved), "service_removed"),
    ]).then((unsubs) => () => {
        disposed = true;
        clearTimeout(fetchTimer);
        unsubs.forEach((fn) => fn());
    });
};
export const servicesColl = (conn) => getCollection(conn, "_srv", fetchServices, subscribeUpdates);
export const subscribeServices = (conn, onChange) => servicesColl(conn).subscribe(onChange);
