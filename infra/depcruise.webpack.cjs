/* depcruise.webpack.cjs */
const path = require("node:path");

module.exports = {
  resolve: {
    extensions: [".ts", ".tsx", ".js", ".jsx"],
    alias: {
      "+infra": path.resolve(__dirname, "infra"),
      "+app": path.resolve(__dirname, "app"),
      "+languages": path.resolve(__dirname, "modules/languages.ts"),
      "+auth": path.resolve(__dirname, "modules/auth"),
      "+newsletter": path.resolve(__dirname, "modules/newsletter"),
      "+campaigns": path.resolve(__dirname, "modules/campaigns"),
      "+showcase": path.resolve(__dirname, "modules/showcase"),
      "+system": path.resolve(__dirname, "modules/system"),
      "+preferences": path.resolve(__dirname, "modules/preferences"),
    },
  },
};
