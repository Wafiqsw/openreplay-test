/**
 * Sample React Native App with Navigation
 * https://github.com/facebook/react-native
 *
 * @format
 */
import OpenReplay from '@openreplay/react-native';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import AppNavigator from './AppNavigator';
import { useEffect } from 'react';
import Config from 'react-native-config';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    // Initialize OpenReplay
    const initOpenReplay = async () => {
      try {
        // Hardcoded credentials (temporary fix for react-native-config issue)
        const OPENREPLAY_KEY = 'iFaBKgBSZd8DhcNyFIaj';
        const OPENREPLAY_INGEST = 'https://api.openreplay.com/ingest';

        console.log('🔵 ========================================');
        console.log('🔵 Starting OpenReplay Initialization...');
        console.log('🔵 ========================================');

        // Debug: Check if OpenReplay is loaded
        console.log('🔍 OpenReplay object:', typeof OpenReplay);
        console.log('🔍 OpenReplay.tracker:', typeof OpenReplay.tracker);
        console.log('🔍 OpenReplay.tracker.startSession:', typeof OpenReplay.tracker?.startSession);

        console.log('🔑 Project Key:', OPENREPLAY_KEY);
        console.log('🌐 Ingest URL:', OPENREPLAY_INGEST);
        console.log('📱 Environment:', __DEV__ ? 'development' : 'production');
        console.log('⏰ Timestamp:', new Date().toISOString());
        console.log('⏳ Attempting to connect to OpenReplay...');

        // startSession is SYNCHRONOUS (returns void), not async!
        console.log('📞 Calling OpenReplay.tracker.startSession (synchronous)...');
        console.log('📞 Arguments:', {
          projectKey: OPENREPLAY_KEY,
          options: {
            crashes: true,
            analytics: true,
            performances: true,
            logs: true,
            screen: true,
          },
          ingestUrl: OPENREPLAY_INGEST
        });

        // Call startSession - it returns void, so no await needed
        OpenReplay.tracker.startSession(
          OPENREPLAY_KEY,
          {
            // Session configuration options
            crashes: true, // Enable crash reporting
            analytics: true, // Enable analytics
            performances: true, // Enable performance monitoring
            logs: true, // Enable console logs
            screen: true, // Enable screen recording
          },
          OPENREPLAY_INGEST
        );

        console.log('✅ startSession called successfully (synchronous)!');

        console.log('✅ ========================================');
        console.log('✅ OpenReplay Session Started Successfully!');
        console.log('✅ ========================================');
        console.log('📊 Features Enabled:');
        console.log('   ✓ Crash Reporting');
        console.log('   ✓ Analytics');
        console.log('   ✓ Performance Monitoring');
        console.log('   ✓ Console Logs Recording');
        console.log('   ✓ Screen Recording');
        console.log('🎥 Session is now being recorded!');

        // Set user metadata (optional - customize as needed)
        OpenReplay.tracker.setMetadata('environment', __DEV__ ? 'development' : 'production');
        OpenReplay.tracker.setMetadata('app_version', '1.0.0');
        OpenReplay.tracker.setMetadata('platform', 'react-native');

        console.log('📝 Metadata set successfully');

        // Set user ID when available (replace with actual user ID from your auth system)
        // OpenReplay.tracker.setUserID("user-id");

        // Track network calls
        OpenReplay.patchNetwork(globalThis as any, () => false, {});
        console.log('🌐 Network tracking enabled');

        console.log('🎬 ========================================');
        console.log('🎬 OpenReplay is LIVE and Recording!');
        console.log('🎬 ========================================');
        console.log('📍 Next Steps:');
        console.log('   1. Use the app for 30-60 seconds');
        console.log('   2. Navigate between screens');
        console.log('   3. Wait 2-5 minutes');
        console.log('   4. Check https://app.openreplay.com → Sessions');
        console.log('🎬 ========================================');

        // Test console logging - these will appear in OpenReplay!
        console.log('🧪 TEST: This log will be recorded in OpenReplay!');
        console.warn('⚠️ TEST: Warnings are also recorded!');
        console.info('ℹ️ TEST: Info logs are recorded too!');

      } catch (error: unknown) {
        console.error('❌ ========================================');
        console.error('❌ Failed to Initialize OpenReplay!');
        console.error('❌ ========================================');

        // Detailed error logging
        console.error('🔍 Error Type:', typeof error);
        console.error('🔍 Error Constructor:', (error as any)?.constructor?.name);
        console.error('🔍 Error Message:', (error as any)?.message);
        console.error('🔍 Error Stack:', (error as any)?.stack);

        // Try to extract all error properties
        if (error && typeof error === 'object') {
          console.error('🔍 All Error Properties:');
          Object.keys(error).forEach(key => {
            console.error(`   - ${key}:`, (error as any)[key]);
          });
        }

        // Full error object
        console.error('🔍 Full Error Object:', error);

        // Try to stringify
        try {
          console.error('🔍 Error JSON:', JSON.stringify(error, Object.getOwnPropertyNames(error), 2));
        } catch (e) {
          console.error('🔍 Could not stringify error');
        }

        console.error('❌ ========================================');
        console.error('💡 Troubleshooting:');
        console.error('   1. Android native setup might be missing');
        console.error('   2. JitPack repository might not be configured');
        console.error('   3. Check your internet connection');
        console.error('   4. Verify project key is correct');
        console.error('   5. Ensure ingest URL is accessible');
        console.error('   6. Try rebuilding: cd android && ./gradlew clean && cd .. && npm run android');
        console.error('❌ ========================================');
      }
    };

    initOpenReplay();

    // Cleanup function
    return () => {
      console.log('🔴 OpenReplay cleanup');
    };
  }, []);


  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        <AppNavigator />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
