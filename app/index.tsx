import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import styles from '../css/style';
import LottieView from 'lottie-react-native';
import { router } from 'expo-router';

export default function App() {
    return (
        <View style={styles.container}>
            <LottieView
                source={require("../assets/upload.json")}
                style={{ width: "100%", height: "100%" }}
                autoPlay
                loop={false}
                onAnimationFinish={() => router.push('/login')}
            />
            <StatusBar style="auto" />
        </View>
    );
}