// src/components/CameraStream.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';

interface CameraStreamProps {
  streamUrl: string;
  enabled?: boolean;
}

export const CameraStream: React.FC<CameraStreamProps> = ({
  streamUrl,
  enabled = true,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  if (!enabled) {
    return (
      <View style={styles.card}>
        <Text>Camera is disabled. Enable it in Settings.</Text>
      </View>
    );
  }

  if (!streamUrl) {
    return (
      <View style={styles.card}>
        <Text>No camera URL configured.</Text>
      </View>
    );
  }

  const html = `
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style>
          body { margin:0; padding:0; background:#000; display:flex; align-items:center; justify-content:center; }
          img { width:100%; height:100%; object-fit:cover; }
        </style>
      </head>
      <body>
        <img src="${streamUrl}" />
      </body>
    </html>
  `;

  return (
    <View style={styles.card}>
      {isLoading && !hasError && (
        <View style={styles.overlay}>
          <ActivityIndicator />
          <Text style={styles.status}>Connecting to camera…</Text>
        </View>
      )}
      {hasError && (
        <View style={styles.overlay}>
          <Text style={styles.status}>Unable to load camera stream.</Text>
        </View>
      )}
      <WebView
        originWhitelist={['*']}
        source={{ html, baseUrl: streamUrl }}
        javaScriptEnabled
        domStorageEnabled
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        style={styles.webview}
        onLoadStart={() => {
          setIsLoading(true);
          setHasError(false);
        }}
        onLoadEnd={() => setIsLoading(false)}
        onError={(e) => {
          console.warn('Camera WebView error:', e.nativeEvent);
          setHasError(true);
          setIsLoading(false);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    height: 260,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  webview: { flex: 1, backgroundColor: '#000' },
  overlay: {
    position: 'absolute',
    inset: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  status: { marginTop: 8 },
});
