import { StyleSheet, Text, View } from 'react-native';

export default function My() {
  return (
    <View style={styles.container}>
      <Text>마이</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
