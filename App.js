import { StyleSheet, Text, View, Image, ScrollView, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const hobbies = ["Dancing", "Gaming", "Adventure", "Cooking"];

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={require("./assets/profile.png")}
          style={styles.avatar}
        />
        <Text style={styles.name}>Jedrielle B. Vedar</Text>
        <Text style={styles.course}>BS Information Technology</Text>
      </View>

      {/* BODY (scrollable) */}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <Text style={styles.heading}>About Me</Text>
        <Text style={styles.paragraph}>
          Hi! I am a third year IT student who loves building mobile apps and
          learning new tools. I am still a beginner in React Native, but I enjoy
          trying new things and seeing my code run on my own phone.
        </Text>
        <Text style={styles.paragraph}>
          In my free time I like to dance, play games with my friends, travel alone, and cook simple meals. One day I want to build an app that
          makes my life easier.
        </Text>

        <Text style={styles.heading}>Hobbies</Text>
        {hobbies.map((hobby) => (
          <View key={hobby} style={styles.hobbyRow}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.hobbyText}>{hobby}</Text>
          </View>
        ))}

        <Text style={styles.heading}>Online Photo (uri)</Text>
        <Image
          source={{
            uri: "https://upload.wikimedia.org/wikipedia/en/d/d2/Cavite_State_University_%28CvSU%29.png",
          }}
          style={styles.onlineImage}
        />
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Jedrielle B. Vedar</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#a5d6a7",
  },
  header: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
    backgroundColor: "#a5d6a7",
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 12,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1b5e20",
  },
  course: {
    fontSize: 16,
    color: "#2e7d32",
    marginTop: 4,
  },
  body: {
    flex: 1,
    backgroundColor: "#f1f8e9",
  },
  bodyContent: {
    padding: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1b5e20",
    marginTop: 16,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 16,
    color: "#444444",
    lineHeight: 22,
    marginBottom: 8,
  },
  hobbyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  bullet: {
    fontSize: 18,
    marginRight: 8,
    color: "#333333",
  },
  hobbyText: {
    fontSize: 16,
    color: "#444444",
  },
  onlineImage: {
    width: 200,
    height: 200,
    resizeMode: "contain",
    alignSelf: "center",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 14,
    backgroundColor: "#a5d6a7",
  },
  footerText: {
    fontSize: 14,
    color: "#1b5e20",
  },
});