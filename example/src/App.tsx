import { Alert, Button, StyleSheet, View } from 'react-native';
import { FileOpener } from 'react-native-file-opener';

export default function App() {
  return (
    <View style={styles.container}>
      <Button
        title="open file"
        onPress={() => {
          const path = '';

          const canOpen = FileOpener.open(path);

          if (!canOpen) {
            Alert.alert('Open failed');
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
