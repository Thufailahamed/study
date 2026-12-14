import { useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassRing, LumaMark } from "@/components/glass";
import { Icon, type IconName } from "@/components/icons";
import { Backdrop, IconButton, PillButton, Tap, Txt } from "@/components/ui";
import { authClient } from "@/lib/auth";
import { colors, fonts, shadow } from "@/theme";

function Field({ icon, ...props }: { icon: IconName } & React.ComponentProps<typeof TextInput>) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.field, focused && styles.fieldFocused]}>
      <Icon name={icon} size={20} color={focused ? colors.primary : colors.muted} />
      <TextInput {...props} placeholderTextColor={colors.muted} style={styles.input}
        onFocus={(event) => { setFocused(true); props.onFocus?.(event); }} onBlur={(event) => { setFocused(false); props.onBlur?.(event); }} />
    </View>
  );
}

export default function SignIn() {
  const insets = useSafeAreaInsets();
  const client = useQueryClient();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const close = () => (router.canGoBack() ? router.back() : router.replace("/"));

  const submit = async () => {
    setError(null);
    if (!email.includes("@")) return setError("Enter the email you use for Luma.");
    if (password.length < (mode === "up" ? 10 : 1)) return setError(mode === "up" ? "Use at least 10 characters for your password." : "Enter your password.");
    if (mode === "up" && name.trim().length < 2) return setError("Enter your name.");
    setBusy(true);
    try {
      const result = mode === "in"
        ? await authClient.signIn.email({ email: email.trim(), password })
        : await authClient.signUp.email({ email: email.trim(), password, name: name.trim() });
      if (result.error) {
        setError(result.error.status === 429 ? "Too many attempts. Wait a minute and try again." : result.error.message || "Check your email and password.");
        return;
      }
      await client.invalidateQueries({ queryKey: ["student"] });
      close();
    } catch {
      setError("Luma can't reach the sign-in service. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Backdrop variant="hero" />
      <View style={styles.ring} pointerEvents="none"><GlassRing size={230} /></View>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView bounces={false} overScrollMode="never" contentContainerStyle={{ paddingTop: Platform.OS === "ios" ? 18 : insets.top + 16, paddingHorizontal: 22, paddingBottom: insets.bottom + 24 }}
          keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.top}>
            <IconButton name="close" label="Close" onPress={close} />
          </View>
          <Animated.View entering={FadeInDown.duration(500)} style={{ marginTop: 20, gap: 8 }}>
            <View style={styles.brand}><LumaMark size={30} /><Txt weight="extrabold" size={20} color={colors.navy}>Luma</Txt></View>
            <Txt weight="extrabold" size={32} color={colors.navy} style={{ lineHeight: 40 }}>
              {mode === "in" ? "Welcome back!" : "Create your\nstudy account"}
            </Txt>
            <Txt size={15} color={colors.inkSoft} style={{ lineHeight: 22 }}>
              {mode === "in" ? "Use the same account as the Luma web app to unlock members' notes." : "One account for the Luma app and website. Your downloads stay on this phone."}
            </Txt>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(120).duration(500)} style={{ gap: 12, marginTop: 28 }}>
            {mode === "up" ? (
              <Animated.View entering={FadeIn.duration(250)}>
                <Field icon="user" placeholder="Full name" value={name} onChangeText={setName} autoComplete="name" textContentType="name" />
              </Animated.View>
            ) : null}
            <Field icon="mail" placeholder="Email address" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address"
              autoComplete="email" textContentType="emailAddress" />
            <Field icon="lock" placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry
              autoComplete={mode === "in" ? "current-password" : "new-password"} textContentType={mode === "in" ? "password" : "newPassword"}
              onSubmitEditing={submit} returnKeyType="go" />
            {error ? (
              <Animated.View entering={FadeIn} style={styles.error}>
                <Icon name="info" size={18} color={colors.danger} />
                <Txt size={13.5} color={colors.danger} style={{ flex: 1, lineHeight: 19 }}>{error}</Txt>
              </Animated.View>
            ) : null}
            <PillButton label={mode === "in" ? "Sign in" : "Create account"} onPress={submit} loading={busy} style={{ marginTop: 8 }} />
            <Tap haptic={false} onPress={() => { setMode(mode === "in" ? "up" : "in"); setError(null); }} style={{ alignSelf: "center", padding: 10 }}>
              <Txt size={14.5} color={colors.inkSoft}>
                {mode === "in" ? "New to Luma? " : "Already have an account? "}
                <Txt weight="bold" size={14.5} color={colors.primary}>{mode === "in" ? "Create an account" : "Sign in"}</Txt>
              </Txt>
            </Tap>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: "row", justifyContent: "flex-end" },
  ring: { position: "absolute", top: 70, right: -70, opacity: 0.9 },
  brand: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 10 },
  field: { flexDirection: "row", alignItems: "center", gap: 12, height: 58, borderRadius: 20, backgroundColor: "#fff", paddingHorizontal: 18, borderWidth: 1.5, borderColor: "transparent", ...shadow },
  fieldFocused: { borderColor: colors.primarySoft },
  input: { flex: 1, height: "100%", fontFamily: fonts.medium, fontSize: 15.5, color: colors.ink },
  error: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14, borderRadius: 16, backgroundColor: "#FDECEC" },
});
