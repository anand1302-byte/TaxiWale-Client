#!/usr/bin/env node

/**
 * Convert Expo managed app → React Native CLI (bare workflow)
 * Author: ChatGPT (for Anand)
 */

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const run = (cmd) => {
  console.log(`\n👉 Running: ${cmd}`);
  execSync(cmd, { stdio: "inherit" });
};

// Step 1: Verify Expo project
if (!fs.existsSync("app.json")) {
  console.error("❌ Not an Expo project. app.json missing!");
  process.exit(1);
}

console.log("✅ Expo project detected.");

// Step 2: Run expo prebuild
run("npx expo prebuild --non-interactive");

// Step 3: Install React Native CLI
try {
  run("npm install -g react-native-cli");
} catch (e) {
  console.warn("⚠️ React Native CLI already installed or skipped.");
}

// Step 4: Install core RN dependencies
run("npm install react-native react-native-screens react-native-safe-area-context react-native-vector-icons");

// Step 5: Add Metro config if missing
const metroPath = path.join(process.cwd(), "metro.config.js");
if (!fs.existsSync(metroPath)) {
  fs.writeFileSync(
    metroPath,
    `
const { getDefaultConfig } = require("metro-config");

module.exports = (async () => {
  const {
    resolver: { sourceExts, assetExts },
  } = await getDefaultConfig();
  return {
    transformer: {
      babelTransformerPath: require.resolve("react-native-svg-transformer"),
    },
    resolver: {
      assetExts: assetExts.filter(ext => ext !== "svg"),
      sourceExts: [...sourceExts, "svg"],
    },
  };
})();
    `.trim()
  );
  console.log("✅ metro.config.js added.");
}

// Step 6: Remove Expo-only commands from package.json
const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"));
delete pkg.scripts["start"];
pkg.scripts["start"] = "npx react-native start";
pkg.scripts["android"] = "npx react-native run-android";
pkg.scripts["ios"] = "npx react-native run-ios";
fs.writeFileSync("package.json", JSON.stringify(pkg, null, 2));
console.log("✅ Updated scripts in package.json.");

// Step 7: Clean Android build cache
if (fs.existsSync("android/gradlew")) {
  run("cd android && gradlew clean");
}

console.log(`
🎉 Conversion Complete!

Now you can run your app with:
  ➤ npm run android     # For Android
  ➤ npm run ios         # For iOS (Mac only)
  ➤ npm start           # To run Metro bundler

Your app is now running on React Native CLI 🚀
`);
