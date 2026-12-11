import React from 'react';
import { useTranslation } from 'react-i18next';
import { SLEEP_AT_END, usePlayerStore } from '../store/usePlayerStore';
import { useUiStore } from '../store/useUiStore';
import { colors } from '../theme';
import Sheet, { SheetItem } from './Sheet';

const MINUTES = [10, 20, 30, 60];

export default function SleepTimerSheet({ visible, onClose }) {
  const { t } = useTranslation();
  const isOn = usePlayerStore((s) => s.sleepAt !== null);

  const choose = (value) => {
    usePlayerStore.getState().setSleepTimer(value);
    useUiStore.getState().showToast(t(value === null ? 'sleep_cleared' : 'sleep_set'));
    onClose();
  };

  return (
    <Sheet visible={visible} title={t('sleep_timer')} onClose={onClose}>
      {MINUTES.map((n) => (
        <SheetItem key={n} label={t('sleep_minutes', { n })} onPress={() => choose(n)} />
      ))}
      <SheetItem label={t('sleep_end')} onPress={() => choose(SLEEP_AT_END)} />
      {isOn && <SheetItem label={t('sleep_off')} color={colors.danger} onPress={() => choose(null)} />}
    </Sheet>
  );
}
