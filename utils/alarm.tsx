import * as IntentLauncher from 'expo-intent-launcher';
import { Platform, Alert } from 'react-native'; // Use Alert instead of alert() for better UX

/**
 * Opens the native Android alarm setter screen with optional pre-filled hour/minute.
 * Falls back to general alarm settings if it fails.
 * @param preFillHour - Optional hour (0-23)
 * @param preFillMinute - Optional minute (0-59)
 * @param message - Optional alarm label/message (some clock apps support it)
 */
export async function openNativeAlarmSetter(
  preFillHour?: number,
  preFillMinute?: number,
  message?: string
): Promise<void> {
  if (Platform.OS !== 'android') {
    Alert.alert('Not supported', 'Native alarm setting is only available on Android');
    return;
  }

  try {
    const extras: Record<string, any> = {};

    if (preFillHour !== undefined) {
      extras['android.intent.extra.alarm.HOUR'] = preFillHour;
    }
    if (preFillMinute !== undefined) {
      extras['android.intent.extra.alarm.MINUTES'] = preFillMinute;
    }
    if (message) {
      extras['android.intent.extra.alarm.MESSAGE'] = message;
    }

    // Optional: Try to skip UI on some devices (works on Google Clock, not everywhere)
    // extras['android.intent.extra.alarm.SKIP_UI'] = true;

    await IntentLauncher.startActivityAsync('android.intent.action.SET_ALARM', {
      extra: extras,
    });
  } catch (error) {
    console.error('Failed to open alarm setter:', error);

    // Fallback: Open the general alarm/clock settings screen
    try {
      await IntentLauncher.startActivityAsync('android.settings.ALARM_SETTINGS');
    } catch (fallbackError) {
      console.error('Fallback also failed:', fallbackError);
      Alert.alert('Error', "Couldn't open the alarm app. Please open it manually.");
    }
  }
}