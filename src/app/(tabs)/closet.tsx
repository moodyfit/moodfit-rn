import { StyleSheet, Text, View } from 'react-native';

export default function Closet() {
  return (
    <View style={styles.container}>
      <Text>옷장</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
