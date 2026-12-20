import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { Chip } from '@/components/chip';
import { Screen } from '@/components/screen';
import { SectionTitle } from '@/components/section-title';
import { Stepper } from '@/components/stepper';
import { TextField } from '@/components/text-field';
import { colors, font, spacing } from '@/constants/theme';
import { otherGuestsBookings } from '@/data/busy-slots';
import { MAX_GUESTS } from '@/data/tables';
import { TIME_SLOTS, formatDate, isInPast, nextDays } from '@/models/time';
import { Table } from '@/models/types';
import { findFreeTable, suggestTimes } from '@/services/booking-service';
import { useBookingDraft } from '@/state/booking-draft';
import { useBookings } from '@/state/bookings';

type Result = { kind: 'free'; table: Table } | { kind: 'none'; suggestions: string[] } | null;

// Book a table: date, time, guests, name and phone, then "Find a table".
export default function BookTableScreen() {
  const router = useRouter();
  const { bookings: myBookings } = useBookings();
  const { setSlot } = useBookingDraft();
  const days = nextDays(7);
  const [date, setDate] = useState(days[0]);
  const [time, setTime] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result>(null);

  const times = TIME_SLOTS.filter((slot) => !isInPast(date, slot));
  // Tables are taken by other guests and by the guest's own earlier bookings.
  const bookings = [...otherGuestsBookings(days), ...myBookings];

  // Any change hides the old result.
  function change(update: () => void) {
    update();
    setResult(null);
    setError('');
  }

  function check(wantedTime: string | null) {
    if (!wantedTime) return setError('Please choose a time.');
    if (name.trim() === '') return setError('Please write your name.');
    if (phone.replace(/\D/g, '').length < 9) return setError('Please write your phone number (at least 9 digits).');
    setError('');

    const table = findFreeTable(date, wantedTime, guests, bookings);
    if (table) {
      setResult({ kind: 'free', table });
    } else {
      setResult({ kind: 'none', suggestions: suggestTimes(date, wantedTime, guests, bookings) });
    }
  }

  // Remember the chosen slot and go on to the pre-order.
  function goToPreOrder(table: Table, chosenTime: string) {
    setSlot({
      date,
      time: chosenTime,
      guests,
      tableNumber: table.number,
      customer: { name: name.trim(), phone: phone.trim() },
    });
    router.push('/home/pre-order');
  }

  function chooseSuggestion(slot: string) {
    setTime(slot);
    check(slot);
  }

  return (
    <Screen>
      <SectionTitle>Date</SectionTitle>
      <View style={styles.wrap}>
        {days.map((d) => (
          <Chip key={d} label={formatDate(d)} selected={d === date} onPress={() => change(() => { setDate(d); setTime(null); })} />
        ))}
      </View>

      <SectionTitle>Time</SectionTitle>
      <View style={styles.wrap}>
        {times.map((slot) => (
          <Chip key={slot} label={slot} selected={slot === time} onPress={() => change(() => setTime(slot))} />
        ))}
        {times.length === 0 && <Text style={styles.note}>We are closed for bookings today. Please choose another day.</Text>}
      </View>

      <View style={styles.guests}>
        <Text style={styles.guestsLabel}>Guests</Text>
        <Stepper value={guests} min={1} max={MAX_GUESTS} onChange={(n) => change(() => setGuests(n))} />
      </View>

      <TextField label="Your name" value={name} onChangeText={(t) => change(() => setName(t))} placeholder="For example, Aziz" />
      <TextField
        label="Phone"
        value={phone}
        onChangeText={(t) => change(() => setPhone(t))}
        placeholder="+998 90 123 45 67"
        keyboardType="phone-pad"
      />

      <BigButton label="Find a table" onPress={() => check(time)} />
      {error !== '' && <Text style={styles.error}>{error}</Text>}

      {result?.kind === 'free' && time && (
        <View style={[styles.card, styles.freeCard]}>
          <Text style={styles.cardTitle}>✓ Table {result.table.number} is free</Text>
          <Text style={styles.cardText}>
            {formatDate(date)} at {time}, {guests} {guests === 1 ? 'guest' : 'guests'}
          </Text>
          <BigButton label="Continue" onPress={() => goToPreOrder(result.table, time)} />
        </View>
      )}

      {result?.kind === 'none' && (
        <View style={[styles.card, styles.noneCard]}>
          <Text style={styles.cardTitle}>No free table at {time}</Text>
          {result.suggestions.length > 0 ? (
            <>
              <Text style={styles.cardText}>These times are free on {formatDate(date)}:</Text>
              <View style={styles.wrap}>
                {result.suggestions.map((slot) => (
                  <Chip key={slot} label={slot} selected={false} onPress={() => chooseSuggestion(slot)} />
                ))}
              </View>
            </>
          ) : (
            <Text style={styles.cardText}>This day is fully booked. Please choose another day.</Text>
          )}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.s },
  note: { fontSize: font.body, color: colors.muted },
  guests: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: spacing.m,
  },
  guestsLabel: { fontSize: font.body + 2, fontWeight: 'bold', color: colors.text },
  error: { fontSize: font.body, color: colors.danger, fontWeight: 'bold', marginTop: spacing.s },
  card: { borderRadius: 14, padding: spacing.m, marginTop: spacing.m, borderWidth: 2, gap: spacing.s },
  freeCard: { backgroundColor: colors.successLight, borderColor: colors.success },
  noneCard: { backgroundColor: colors.dangerLight, borderColor: colors.danger },
  cardTitle: { fontSize: font.large, fontWeight: 'bold', color: colors.text },
  cardText: { fontSize: font.body, color: colors.text },
});
