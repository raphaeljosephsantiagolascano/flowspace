import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { Tap } from '../components/Tap';
import { Button, GoogleDot } from '../components/Button';
import { Input } from '../components/Field';
import { Logo } from '../components/Logo';
import { colors } from '../theme/colors';

export default function Login() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const signIn = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/home');
    }, 650);
  };

  return (
    <Screen topPad={40} contentStyle={{ flexGrow: 1, justifyContent: 'center', paddingHorizontal: 28 }}>
      <View style={{ marginBottom: 34 }}>
        <Logo size={38} fontSize={20} />
      </View>
      <Text weight={800} size={26} lh={30} color={colors.textPrimary} ls={-0.5} style={{ marginBottom: 6 }}>
        Welcome back
      </Text>
      <Text weight={500} size={15} color={colors.textMuted} style={{ marginBottom: 30 }}>
        Sign in to your workspace.
      </Text>

      <View style={{ gap: 14 }}>
        <Input label="Email" placeholder="alex@example.com" defaultValue="alex@example.com" keyboardType="email-address" autoCapitalize="none" />
        <Input label="Password" rightLabel="Forgot?" placeholder="••••••••" defaultValue="password" secureTextEntry />
      </View>

      <Button label="Sign In" onPress={signIn} loading={loading} style={{ marginTop: 22 }} />

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 20 }}>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.borderStrong }} />
        <Text weight={600} size={12} color={colors.textDisabled}>
          OR
        </Text>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.borderStrong }} />
      </View>

      <Button
        label="Continue with Google"
        variant="secondary"
        onPress={() => router.replace('/home')}
        fontSize={15}
        left={<GoogleDot />}
      />

      <Text weight={500} size={14} color={colors.textMuted} center style={{ marginTop: 26 }}>
        New here?{' '}
        <Text weight={700} size={14} color={colors.primary} onPress={() => router.push('/register')}>
          Create account
        </Text>
      </Text>
    </Screen>
  );
}
