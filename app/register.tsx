import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { Tap } from '../components/Tap';
import { Icon } from '../components/Icon';
import { Button } from '../components/Button';
import { Input } from '../components/Field';
import { colors } from '../theme/colors';

export default function Register() {
  const router = useRouter();
  return (
    <Screen topPad={40} contentStyle={{ flexGrow: 1, justifyContent: 'center', paddingHorizontal: 28 }}>
      <Tap onPress={() => router.back()} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 26 }}>
        <Icon name="chevronLeft" size={18} color={colors.textLabel} strokeWidth={2.2} />
        <Text weight={600} size={14} color={colors.textLabel}>
          Back
        </Text>
      </Tap>

      <Text weight={800} size={26} lh={30} color={colors.textPrimary} ls={-0.5} style={{ marginBottom: 6 }}>
        Create your account
      </Text>
      <Text weight={500} size={15} color={colors.textMuted} style={{ marginBottom: 28 }}>
        One calm workspace for life and work.
      </Text>

      <View style={{ gap: 13 }}>
        <Input label="Full name" placeholder="Alex Rivera" height={50} />
        <Input label="Email" placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" height={50} />
        <Input label="Password" placeholder="At least 8 characters" secureTextEntry height={50} />
        <Input label="Confirm password" placeholder="Re-enter password" secureTextEntry height={50} />
      </View>

      <Button label="Create Account" onPress={() => router.replace('/home')} style={{ marginTop: 22 }} />

      <Text weight={500} size={14} color={colors.textMuted} center style={{ marginTop: 24 }}>
        Already have an account?{' '}
        <Text weight={700} size={14} color={colors.primary} onPress={() => router.replace('/login')}>
          Sign in
        </Text>
      </Text>
    </Screen>
  );
}
