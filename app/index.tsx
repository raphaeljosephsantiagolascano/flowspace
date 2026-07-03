import React, { useState } from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '../components/Text';
import { Tap } from '../components/Tap';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import { OnboardingArt } from '../components/OnboardingArt';
import { colors } from '../theme/colors';

const SLIDES = [
  {
    title: 'Organize everything in one space',
    desc: 'Manage tasks, projects, notes, files, and schedules from one clean workspace.',
    grad: ['#5B57E0', '#8B78EC'] as const,
    shadow: 'rgba(91,87,224,0.5)',
  },
  {
    title: 'Work privately or with others',
    desc: 'Start solo, then invite collaborators when a project becomes shared.',
    grad: ['#12A594', '#39C3A9'] as const,
    shadow: 'rgba(18,165,148,0.5)',
  },
  {
    title: 'Extend your workspace',
    desc: 'Connect tools like Calendar, Drive, Meet, Notion, and learning plugins when you need them.',
    grad: ['#D98A2B', '#E8A94E'] as const,
    shadow: 'rgba(217,138,43,0.45)',
  },
];

export default function Onboarding() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [i, setI] = useState(0);
  const slide = SLIDES[i];

  const next = () => (i < 2 ? setI(i + 1) : router.replace('/login'));

  return (
    <LinearGradient colors={['#F6F5F2', '#EEF0FB']} style={{ flex: 1 }}>
      <View style={{ flex: 1, paddingTop: insets.top + 16, paddingBottom: insets.bottom + 20, paddingHorizontal: 28 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <Logo />
          <Tap onPress={() => router.replace('/login')}>
            <Text weight={600} size={14} color={colors.textLabel}>
              Skip
            </Text>
          </Tap>
        </View>

        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 28 }}>
          <LinearGradient
            colors={slide.grad}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              width: 230,
              height: 230,
              borderRadius: 34,
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: slide.grad[0],
              shadowOpacity: 0.4,
              shadowRadius: 30,
              shadowOffset: { width: 0, height: 22 },
              elevation: 12,
            }}
          >
            <OnboardingArt index={i} />
          </LinearGradient>

          <View style={{ gap: 12, paddingHorizontal: 6, alignItems: 'center' }}>
            <Text weight={800} size={25} lh={30} color={colors.textPrimary} center ls={-0.5}>
              {slide.title}
            </Text>
            <Text weight={500} size={15} lh={23} color={colors.textMuted} center>
              {slide.desc}
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 7, marginVertical: 24 }}>
          {SLIDES.map((_, idx) => (
            <View
              key={idx}
              style={{
                height: 7,
                borderRadius: 99,
                width: idx === i ? 22 : 7,
                backgroundColor: idx === i ? colors.primary : colors.borderDashed,
              }}
            />
          ))}
        </View>

        <View style={{ gap: 11 }}>
          <Button label={i === 2 ? 'Get Started' : 'Next'} onPress={next} />
          <Button label="Sign In" variant="secondary" onPress={() => router.replace('/login')} />
        </View>
      </View>
    </LinearGradient>
  );
}
