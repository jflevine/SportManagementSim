import {createHandler} from './handler.mjs';
// New preview function only, after review. No credentials, tables, logs, or writes.
Deno.serve(createHandler());
