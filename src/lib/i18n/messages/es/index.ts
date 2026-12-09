import type { Messages } from "../../translate";
import common from "./common";
import editor from "./editor";
import app from "./app";
import publicPages from "./public";
import server from "./server";

// One file per area of the app, merged here. A text used in several areas
// lives in common.ts.
const es: Messages = {
  ...common,
  ...editor,
  ...app,
  ...publicPages,
  ...server,
};

export default es;
