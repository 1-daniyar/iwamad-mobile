import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';

export default function AccountScreen() {
  const { user, status } = useAuth();
  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text style={styles.line}>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.line}>{`Signed in as ${user.email}`}</Text>
      <Pressable onPress={() => signOutUser()} style={styles.button}>
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 12, backgroundColor: '#fff' },
  line: { fontSize: 18 },
  button: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#1d4ed8',
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});
