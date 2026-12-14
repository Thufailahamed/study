const { AndroidConfig, IOSConfig, withAndroidManifest, withXcodeProject } = require("expo/config-plugins");

module.exports = function withStoreBilling(config) {
  config = withAndroidManifest(config, (config) => {
    const activity = AndroidConfig.Manifest.getMainActivityOrThrow(config.modResults);
    // Google Play can send the user to a banking app while a purchase is in progress.
    activity.$["android:launchMode"] = "singleTop";
    return config;
  });

  return withXcodeProject(config, (config) => {
    const project = config.modResults;
    const { uuid } = IOSConfig.XcodeUtils.getApplicationNativeTarget({ project, projectName: config.modRequest.projectName });
    const attributes = project.getFirstProject().firstProject.attributes ??= {};
    const targets = attributes.TargetAttributes ??= {};
    const target = targets[uuid] ??= {};
    const capabilities = target.SystemCapabilities ??= {};
    capabilities["com.apple.InAppPurchase"] = { enabled: 1 };
    return config;
  });
};
