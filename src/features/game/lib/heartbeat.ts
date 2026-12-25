/** How often a screen pings the server, in milliseconds. */
export const PING_INTERVAL = 2000;

/** After how long without a pong a screen connects again. */
export const MAX_SERVER_SILENCE = 4 * PING_INTERVAL;

/** After how long without a ping the server disconnects a screen. */
export const MAX_SCREEN_SILENCE = 5 * PING_INTERVAL;
