import { getCollection } from "./collection.js";
import { getStates } from "./commands.js";
import { atLeastHaVersion } from "./util.js";
const hasOwn = Object.prototype.hasOwnProperty;
function copyAttributes(target, source, removed) {
    if (!source)
        return;
    for (const key in source) {
        if (!hasOwn.call(source, key) || removed.has(key))
            continue;
        if (key === "__proto__") {
            Object.defineProperty(target, key, {
                value: source[key],
                enumerable: true,
                configurable: true,
                writable: true,
            });
        }
        else {
            target[key] = source[key];
        }
    }
}
function updateAttributes(current, toAdd, toRemove) {
    if (!toRemove) {
        return toAdd ? Object.assign(Object.assign({}, current), toAdd) : current;
    }
    const removed = new Set();
    for (const key of toRemove) {
        removed.add(String(key));
    }
    const next = {};
    copyAttributes(next, current, removed);
    copyAttributes(next, toAdd, removed);
    return next;
}
function applyUpdates(currentState, updates, state) {
    if (updates.a) {
        for (const entityId in updates.a) {
            if (!hasOwn.call(updates.a, entityId))
                continue;
            if (!state)
                state = Object.assign({}, currentState);
            const newState = updates.a[entityId];
            const last_changed = new Date(newState.lc * 1000).toISOString();
            state[entityId] = {
                entity_id: entityId,
                state: newState.s,
                attributes: newState.a,
                context: typeof newState.c === "string"
                    ? { id: newState.c, parent_id: null, user_id: null }
                    : newState.c,
                last_changed: last_changed,
                last_updated: newState.lu
                    ? new Date(newState.lu * 1000).toISOString()
                    : last_changed,
            };
        }
    }
    if (updates.r) {
        for (const entityId of updates.r) {
            const target = state || currentState;
            if (target && hasOwn.call(target, entityId)) {
                if (!state)
                    state = Object.assign({}, currentState);
                delete state[entityId];
            }
        }
    }
    if (updates.c) {
        for (const entityId in updates.c) {
            if (!hasOwn.call(updates.c, entityId))
                continue;
            const target = state || currentState;
            let entityState = target && hasOwn.call(target, entityId) ? target[entityId] : undefined;
            if (!entityState) {
                console.warn("Received state update for unknown entity", entityId);
                continue;
            }
            entityState = Object.assign({}, entityState);
            const { "+": toAdd, "-": toRemove } = updates.c[entityId];
            if (toAdd) {
                if (toAdd.s !== undefined) {
                    entityState.state = toAdd.s;
                }
                if (toAdd.c) {
                    if (typeof toAdd.c === "string") {
                        entityState.context = Object.assign(Object.assign({}, entityState.context), { id: toAdd.c });
                    }
                    else {
                        entityState.context = Object.assign(Object.assign({}, entityState.context), toAdd.c);
                    }
                }
                if (toAdd.lc) {
                    entityState.last_updated = entityState.last_changed = new Date(toAdd.lc * 1000).toISOString();
                }
                else if (toAdd.lu) {
                    entityState.last_updated = new Date(toAdd.lu * 1000).toISOString();
                }
            }
            const addedAttrs = toAdd === null || toAdd === void 0 ? void 0 : toAdd.a;
            const removedAttrs = toRemove === null || toRemove === void 0 ? void 0 : toRemove.a;
            if (addedAttrs || removedAttrs) {
                entityState.attributes = updateAttributes(entityState.attributes, addedAttrs, removedAttrs);
            }
            if (!state)
                state = Object.assign({}, currentState);
            state[entityId] = entityState;
        }
    }
    return state;
}
const subscribeUpdates = async (conn, store, batchUpdates) => {
    let replace = true;
    let pending;
    const markReplace = () => {
        replace = true;
    };
    const flush = () => {
        const state = pending;
        pending = undefined;
        // The collection was torn down meanwhile: don't bring the old states back.
        if (store.state === state) {
            store.setState(state, true);
        }
    };
    conn.addEventListener("ready", markReplace);
    try {
        const unsub = await conn.subscribeMessage((ev) => {
            // The collection was torn down, but the subscription is still being
            // removed: don't bring the states back.
            if (!replace && store.state === undefined)
                return;
            const state = applyUpdates(replace ? undefined : store.state, ev, replace ? {} : pending);
            replace = false;
            if (!state)
                return;
            if (!batchUpdates) {
                store.setState(state, true);
                return;
            }
            if (state !== pending) {
                const scheduleFlush = !pending;
                pending = state;
                store.setState(pending, true, false);
                if (scheduleFlush) {
                    Promise.resolve().then(flush);
                }
            }
        }, {
            type: "subscribe_entities",
        });
        return () => {
            conn.removeEventListener("ready", markReplace);
            void unsub();
        };
    }
    catch (err) {
        conn.removeEventListener("ready", markReplace);
        throw err;
    }
};
function legacyProcessEvent(store, event) {
    const state = store.state;
    if (state === undefined)
        return;
    const { entity_id, new_state } = event.data;
    if (new_state) {
        store.setState({ [new_state.entity_id]: new_state });
    }
    else {
        const newStates = Object.assign({}, state);
        delete newStates[entity_id];
        store.setState(newStates, true);
    }
}
async function legacyFetchEntityStates(conn) {
    const states = await getStates(conn);
    const entityStates = {};
    for (let i = 0; i < states.length; i++) {
        const state = states[i];
        entityStates[state.entity_id] = state;
    }
    return entityStates;
}
const legacySubscribeUpdates = (conn, store) => conn.subscribeEvents((ev) => legacyProcessEvent(store, ev), "state_changed");
const createdWithBatchUpdates = new WeakMap();
export const entityStatesColl = (conn, options) => {
    var _a;
    if (!atLeastHaVersion(conn.haVersion, 2022, 4, 0)) {
        return getCollection(conn, "_ent", legacyFetchEntityStates, legacySubscribeUpdates);
    }
    const batchUpdates = (_a = options === null || options === void 0 ? void 0 : options.batchUpdates) !== null && _a !== void 0 ? _a : false;
    const exists = "_ent" in conn;
    const coll = getCollection(conn, "_ent", undefined, (conn, store) => subscribeUpdates(conn, store, batchUpdates));
    if (!exists) {
        createdWithBatchUpdates.set(coll, batchUpdates);
    }
    else if ((options === null || options === void 0 ? void 0 : options.batchUpdates) !== undefined &&
        createdWithBatchUpdates.has(coll) &&
        createdWithBatchUpdates.get(coll) !== batchUpdates) {
        console.warn(`Entity states collection already exists with batchUpdates: ${createdWithBatchUpdates.get(coll)}, ignoring batchUpdates: ${batchUpdates}`);
    }
    return coll;
};
export const subscribeEntityStates = (conn, onChange, options) => entityStatesColl(conn, options).subscribe(onChange);
/** @deprecated Use entityStatesColl */
export const entitiesColl = entityStatesColl;
/** @deprecated Use subscribeEntityStates */
export const subscribeEntities = subscribeEntityStates;
