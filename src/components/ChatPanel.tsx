import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../hooks/useChat';
import { sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';

type Props = { eventId: number; eventTitle: string };

export default function ChatPanel({ eventId, eventTitle }: Props) {
  const { messages, status } = useChat(eventId, eventTitle);
  const { user } = useAuth();
  const [text, setText] = useState('');
  const isEmpty = text.trim() === '';

  useEffect(() => {
    askNotificationPermission();
  }, []);

  function handleSend() {
    sendMessage(eventId, text.trim());
    setText('');
  }

  return (
    <View style={styles.panel}>
      <Text style={styles.heading}>Live chat</Text>
      {user ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Write a message"
            maxLength={200}
            value={text}
            onChangeText={setText}
          />
          <Pressable
            onPress={handleSend}
            disabled={isEmpty}
            style={[styles.button, isEmpty && styles.disabled]}
          >
            <Text>Send</Text>
          </Pressable>
        </>
      ) : (
        <Pressable onPress={() => router.push('/login')} style={styles.button}>
          <Text>Sign in to chat</Text>
        </Pressable>
      )}

      {status === 'connecting' && <Text>Connecting</Text>}
      {status === 'error' && <Text>Chat unavailable</Text>}
      {status === 'live' && messages.length === 0 && <Text>No messages yet</Text>}

      {[...messages].reverse().map((m) => (
        <Text key={m.id} style={styles.message}>
          {m.author}: {m.text}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { marginTop: 24, gap: 8 },
  heading: { fontSize: 20, fontWeight: 'bold' },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#9ca3af',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  button: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#9ca3af',
    borderRadius: 8,
  },
  disabled: { opacity: 0.4 },
  message: { fontSize: 16 },
});
