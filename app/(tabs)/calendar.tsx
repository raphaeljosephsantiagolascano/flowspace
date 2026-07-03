import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from '../../components/Text';
import { Screen } from '../../components/Screen';
import { Card, AddButton } from '../../components/ui';
import { EventCard } from '../../components/cards';
import { colors } from '../../theme/colors';
import { useApp } from '../../data/store';
import { events, today } from '../../data/mock';

const WEEK_DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const EVENT_DAYS: Record<number, string> = { 2: '#5B57E0', 3: '#E5645E', 5: '#D98A2B', 6: '#5B57E0' };

export default function Calendar() {
  const router = useRouter();
  const { openSheet } = useApp();

  const cells = Array.from({ length: 35 }, (_, i) => {
    const n = i - 2; // month starts offset by 2 (matches design)
    const valid = n >= 1 && n <= 31;
    const isToday = n === 2;
    return {
      n: valid ? String(n) : '',
      color: isToday ? '#fff' : valid ? colors.textBody : 'transparent',
      bg: isToday ? colors.primary : 'transparent',
      dot: valid && EVENT_DAYS[n] && !isToday ? EVENT_DAYS[n] : 'transparent',
    };
  });

  return (
    <Screen topPad={10}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <View>
          <Text weight={800} size={24} color={colors.textPrimary} ls={-0.5}>
            Calendar
          </Text>
          <Text weight={500} size={13} color={colors.textFaint} style={{ marginTop: 3 }}>
            {today.month}
          </Text>
        </View>
        <AddButton onPress={() => openSheet('addEvent')} />
      </View>

      {/* Month grid */}
      <Card radius={18} style={{ padding: 16, marginBottom: 22 }} elevation="card">
        <View style={{ flexDirection: 'row', marginBottom: 6 }}>
          {WEEK_DAYS.map((d, i) => (
            <Text key={i} weight={700} size={10} color="#B0B0A6" center style={{ flex: 1 }}>
              {d}
            </Text>
          ))}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {cells.map((c, i) => (
            <View key={i} style={{ width: `${100 / 7}%`, aspectRatio: 1, padding: 1 }}>
              <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 9, backgroundColor: c.bg, gap: 2 }}>
                <Text weight={600} size={12} color={c.color}>
                  {c.n}
                </Text>
                <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: c.dot }} />
              </View>
            </View>
          ))}
        </View>
      </Card>

      <Text weight={700} size={16} color={colors.textPrimary} style={{ marginBottom: 12 }}>
        Upcoming
      </Text>
      <View style={{ gap: 10 }}>
        {events.map((e) => (
          <EventCard key={e.id} event={e} onPress={() => router.push(`/meeting/${e.id}`)} />
        ))}
      </View>
    </Screen>
  );
}
