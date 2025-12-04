# OpenReplay Implementation Guide

## Overview
OpenReplay has been successfully implemented in your React Native application. This document explains the setup and how to use it.

## What Was Implemented

### 1. Fixed Import Statement
Changed from `Openreplay` to `OpenReplay` (correct casing)

### 2. Enhanced Session Initialization
The OpenReplay tracker is now initialized with comprehensive configuration:

```tsx
await OpenReplay.tracker.startSession(
  Config.REACT_APP_KEY || '',
  {
    crashes: true,        // Enable crash reporting
    analytics: true,      // Enable analytics
    performances: true,   // Enable performance monitoring
    logs: true,          // Enable console logs
    screen: true,        // Enable screen recording
  },
  Config.REACT_APP_INGEST || ''
);
```

### 3. Error Handling
Added try-catch block to handle initialization errors gracefully

### 4. Network Tracking
Enabled automatic network request tracking with `OpenReplay.patchNetwork()`

### 5. Metadata
Added environment metadata (development/production) automatically

## Environment Variables Required

You need to configure your `.env` file with the following variables:

```env
REACT_APP_KEY=your_openreplay_project_key
REACT_APP_INGEST=your_openreplay_ingest_url
```

### How to Get These Values:

1. **REACT_APP_KEY**: 
   - Go to your OpenReplay dashboard
   - Navigate to Preferences → Projects
   - Copy your Project Key

2. **REACT_APP_INGEST**: 
   - This is typically `https://your-instance.openreplay.com/ingest` for cloud
   - Or your self-hosted ingest URL
   - Check your OpenReplay dashboard under Preferences → Projects

## Features Enabled

### ✅ Session Recording
All user interactions and screen changes are automatically recorded

### ✅ Network Monitoring
All network requests (fetch, XMLHttpRequest) are tracked

### ✅ Crash Reporting
Application crashes are automatically captured and reported

### ✅ Performance Monitoring
Performance metrics are tracked

### ✅ Console Logs
Console logs are captured in the session replay

## Additional Features You Can Use

### Set User Identity
When a user logs in, identify them:

```tsx
OpenReplay.tracker.setUserID("user-123");
```

### Add Custom Metadata
Track additional context:

```tsx
OpenReplay.tracker.setMetadata("plan", "premium");
OpenReplay.tracker.setMetadata("version", "1.2.3");
```

### Track Custom Events
Log custom events:

```tsx
OpenReplay.tracker.event("button_clicked", { button: "checkout" });
```

### Track Issues
Mark specific issues:

```tsx
OpenReplay.tracker.issue("Payment failed", "error");
```

## Testing the Implementation

1. **Start Metro bundler:**
   ```bash
   npm start
   ```

2. **Run on device/simulator:**
   ```bash
   npm run android
   # or
   npm run ios
   ```

3. **Verify in console:**
   - You should see "OpenReplay initialized successfully" in the Metro logs
   - If there's an error, check your environment variables

4. **Check OpenReplay Dashboard:**
   - Go to your OpenReplay dashboard
   - Navigate to Sessions
   - You should see your session appear within a few seconds

## Troubleshooting

### Session not appearing in dashboard?
- Verify your `REACT_APP_KEY` and `REACT_APP_INGEST` are correct
- Check Metro console for error messages
- Ensure you have internet connectivity

### Network requests not tracked?
- Make sure `OpenReplay.patchNetwork()` is called after `startSession()`
- Verify network tracking is enabled in your OpenReplay project settings

### App crashes on startup?
- Check that `@openreplay/react-native` is properly installed
- Verify `react-native-config` is configured correctly
- Run `npx react-native clean` and rebuild

## Best Practices

1. **User Privacy**: Always inform users about session recording in your privacy policy
2. **Sensitive Data**: Use sanitization to hide sensitive information
3. **User ID**: Set user ID after authentication for better session tracking
4. **Metadata**: Add relevant metadata to help filter and search sessions
5. **Production**: Consider disabling or sampling sessions in production to reduce costs

## Next Steps

- [ ] Configure your `.env` file with actual OpenReplay credentials
- [ ] Test the implementation on a device/simulator
- [ ] Add user identification after login
- [ ] Configure data sanitization for sensitive fields
- [ ] Set up alerts and notifications in OpenReplay dashboard
